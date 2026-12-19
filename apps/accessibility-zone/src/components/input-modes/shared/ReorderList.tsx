'use client';

import { useEffect, useRef, useState } from 'react';

import type { Locale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';
import { GripVertical } from 'lucide-react';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { moveItem, type SessionId, SESSIONS } from './order';

type Outcome = 'none' | 'drag' | 'button' | 'outside' | 'same' | 'escape' | 'system' | 'edge';

/** 끄는 동안의 임시 상태. 확정된 순서(order)와 따로 둔다. over는 지금 놓으면 갈 자리이고, 목록 밖이면 null이다. */
type Drag = { id: SessionId; pointerId: number; grip: Element; over: number | null };

const content = {
  ko: {
    practice: '실습',
    list: '행사 순서 (교육 예시)',
    names: { A: 'A 개회식', B: 'B 기조 강연', C: 'C 실습 워크숍' },
    up: (id: SessionId) => `${id} 위로`,
    down: (id: SessionId) => `${id} 아래로`,
    grip: '끌기',
    reset: '처음 순서로',
    position: (id: SessionId, total: number, place: number) => `${id}, ${total}개 중 ${place}번째`,
    observed: '페이지가 읽은 DOM과 상태',
    order: '목록의 DOM 순서',
    dragging: '끄는 중인 임시 위치',
    idle: '없음',
    preview: (id: SessionId, order: string) => `${id}를 끄는 중. 놓으면 ${order}`,
    outside: (id: SessionId) => `${id}를 끄는 중. 목록 밖이라 놓아도 바뀌지 않음`,
    last: '마지막 조작의 결과',
    outcomes: {
      none: '아직 없음',
      drag: '끌어서 확정',
      button: '버튼으로 확정',
      outside: '끌기 취소: 목록 밖에서 놓음',
      same: '끌기 취소: 제자리에 놓음',
      escape: '끌기 취소: Escape',
      system: '끌기 취소: 브라우저가 포인터를 거둠',
      edge: '끝이라 옮기지 않음',
    },
    changes: '순서가 바뀐 횟수',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    list: 'Event order (teaching example)',
    names: { A: 'A Opening', B: 'B Keynote', C: 'C Workshop' },
    up: (id: SessionId) => `Move ${id} up`,
    down: (id: SessionId) => `Move ${id} down`,
    grip: 'Drag',
    reset: 'Back to the first order',
    position: (id: SessionId, total: number, place: number) => `${id}, ${place} of ${total}`,
    observed: 'DOM and state the page read',
    order: 'DOM order of the list',
    dragging: 'Temporary position while dragging',
    idle: 'None',
    preview: (id: SessionId, order: string) => `Dragging ${id}. Dropping gives ${order}`,
    outside: (id: SessionId) => `Dragging ${id}. Outside the list, so dropping changes nothing`,
    last: 'Result of the last operation',
    outcomes: {
      none: 'None yet',
      drag: 'Confirmed by dragging',
      button: 'Confirmed by a button',
      outside: 'Drag canceled: released outside the list',
      same: 'Drag canceled: released in place',
      escape: 'Drag canceled: Escape',
      system: 'Drag canceled: the browser took the pointer away',
      edge: 'At the end, so not moved',
    },
    changes: 'Times the order changed',
    focus: 'document.activeElement',
  },
};

const targetClass = 'min-h-[2.75rem] aria-disabled:border-dashed aria-disabled:text-text-light';

/**
 * 가상의 행사 셋의 순서를 끌기와 버튼 두 길로 바꾼다. 두 길은 같은 moveItem으로 같은 순서에 닿는다.
 * 끄는 동안에는 임시 위치만 바꾸고, 목록 안에서 놓았을 때만 확정한다.
 * 목록 밖에서 놓기 · Escape · pointercancel · 포인터 캡처 손실은 모두 원래 순서로 끝난다.
 */
export const ReorderList = ({ instructions }: { instructions: Record<Locale, string> }) => {
  const c = useLang(content);
  const hint = useLang(instructions);
  const [order, setOrder] = useState<readonly SessionId[]>(SESSIONS);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [outcome, setOutcome] = useState<Outcome>('none');
  const [changes, setChanges] = useState(0);
  const [status, setStatus] = useState('');
  const [domOrder, setDomOrder] = useState('');
  const [active, refresh] = useActiveElement();
  const list = useRef<HTMLOListElement>(null);
  /** 이벤트 사이에 바로 읽는 끌기 세션. 끝난 세션의 늦은 이벤트는 여기서 걸러진다. */
  const session = useRef<Drag | null>(null);
  const refocus = useRef<HTMLElement | null>(null);

  const setSession = (next: Drag | null) => {
    session.current = next;
    setDrag(next);
  };

  /** 포인터 좌표가 가리키는 자리. 캡처 중에는 이벤트 target이 손잡이에 묶이므로 좌표로 직접 찾는다. */
  const indexAt = (x: number, y: number) => {
    const element = list.current;
    if (!element) return null;
    const box = element.getBoundingClientRect();
    if (x < box.left || x > box.right || y < box.top || y > box.bottom) return null;
    const rows = [...element.children];
    const index = rows.findIndex((row) => y <= row.getBoundingClientRect().bottom);
    return index === -1 ? rows.length - 1 : index;
  };

  const commit = (id: SessionId, to: number, how: 'drag' | 'button') => {
    const next = moveItem(order, order.indexOf(id), to);
    if (next === order) return false;
    setOrder(next);
    setChanges((count) => count + 1);
    setStatus(c.position(id, next.length, to + 1));
    setOutcome(how);
    return true;
  };

  const cancel = (pointerId: number, why: 'system') => {
    if (session.current?.pointerId !== pointerId) return;
    setSession(null);
    setOutcome(why);
  };

  const press = (id: SessionId, delta: number, button: HTMLElement) => {
    if (session.current) return;
    refocus.current = document.activeElement === button ? button : null;
    if (!commit(id, order.indexOf(id) + delta, 'button')) setOutcome('edge');
  };

  const reset = () => {
    setOrder(SESSIONS);
    setChanges(0);
    setStatus('');
    setOutcome('none');
  };

  /** 순서가 바뀌면서 브라우저가 초점을 떨어뜨렸을 때만, 누른 그 버튼으로 되돌린다. */
  useEffect(() => {
    const button = refocus.current;
    refocus.current = null;
    if (button && document.activeElement !== button) button.focus();
    setDomOrder(
      [...(list.current?.children ?? [])].map((row) => row.getAttribute('data-session')).join(', '),
    );
    refresh();
  }, [order, refresh]);

  const dragging = drag !== null;
  useEffect(() => {
    if (!dragging) return;
    const onKeyDown = ({ key }: KeyboardEvent) => {
      const current = session.current;
      if (key !== 'Escape' || !current) return;
      session.current = null;
      setDrag(null);
      setOutcome('escape');
      current.grip.releasePointerCapture(current.pointerId);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dragging]);

  const preview = () => {
    if (!drag) return c.idle;
    if (drag.over === null) return c.outside(drag.id);
    return c.preview(drag.id, moveItem(order, order.indexOf(drag.id), drag.over).join(', '));
  };

  return (
    <PracticeFrame label={c.practice} instructions={hint}>
      <div className="flex flex-col gap-md">
        <ol ref={list} aria-label={c.list} className="flex flex-col gap-sm">
          {order.map((id, index) => (
            <li
              key={id}
              data-session={id}
              className={cx(
                'flex flex-wrap items-center gap-sm rounded-sm border p-sm text-xsm',
                drag?.id === id ? 'border-dashed border-stroke-primary' : 'border-stroke-light',
              )}
            >
              <span className="min-w-0 flex-1 basis-[8rem] font-semiBold text-text-default">
                {c.names[id]}
              </span>
              <button
                type="button"
                aria-disabled={index === 0 || undefined}
                className={cx(controlClass, targetClass)}
                onClick={(event) => press(id, -1, event.currentTarget)}
              >
                {c.up(id)}
              </button>
              <button
                type="button"
                aria-disabled={index === order.length - 1 || undefined}
                className={cx(controlClass, targetClass)}
                onClick={(event) => press(id, 1, event.currentTarget)}
              >
                {c.down(id)}
              </button>
              {/* 같은 일을 하는 버튼이 옆에 있어, 포인터 전용 손잡이는 접근성 트리에서 뺀다. 화면 스크롤을 막지 않도록 touch-action은 손잡이에만 건다. */}
              <span
                aria-hidden="true"
                data-grip={id}
                className="inline-flex min-h-[2.75rem] min-w-[2.75rem] cursor-grab touch-none select-none items-center justify-center gap-xs rounded-sm border border-dashed border-stroke-light px-sm text-text-light"
                onPointerDown={(event) => {
                  if (event.button !== 0 || session.current) return;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setSession({
                    id,
                    pointerId: event.pointerId,
                    grip: event.currentTarget,
                    over: index,
                  });
                }}
                onPointerMove={(event) => {
                  const current = session.current;
                  if (current?.pointerId !== event.pointerId) return;
                  const over = indexAt(event.clientX, event.clientY);
                  if (over !== current.over) setSession({ ...current, over });
                }}
                onPointerUp={(event) => {
                  const current = session.current;
                  if (current?.pointerId !== event.pointerId) return;
                  setSession(null);
                  const over = indexAt(event.clientX, event.clientY);
                  if (over === null) setOutcome('outside');
                  else if (!commit(current.id, over, 'drag')) setOutcome('same');
                }}
                onPointerCancel={(event) => cancel(event.pointerId, 'system')}
                onLostPointerCapture={(event) => cancel(event.pointerId, 'system')}
              >
                <GripVertical className="h-4 w-4 shrink-0" />
                {c.grip}
              </span>
            </li>
          ))}
        </ol>
        <p role="status" className="min-h-[1.5rem] text-xsm font-semiBold text-text-default">
          {status}
        </p>
        <div>
          <button type="button" className={cx(controlClass, 'min-h-[2.75rem]')} onClick={reset}>
            {c.reset}
          </button>
        </div>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.order, domOrder],
          [c.dragging, preview()],
          [c.last, c.outcomes[outcome]],
          [c.changes, String(changes)],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
