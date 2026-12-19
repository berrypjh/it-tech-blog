'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass, fieldClass, SESSION_IDS, type SessionId } from '../../shared/sessions';

type Outcome = 'none' | 'untouched' | 'kept' | 'restored' | 'next' | 'previous' | 'add';
type DetailId = 'S17' | 'S18';

/** 화면에 반영된 뒤에 할 초점 처리. 지운 행의 이웃으로 옮기거나, 갱신 전에 초점이 있던 입력을 확인한다. */
type Pending =
  | { kind: 'removed'; target: SessionId | 'add'; how: 'next' | 'previous' | 'add' }
  | { kind: 'updated'; field: HTMLInputElement | null; start: number | null; end: number | null };

type Reading = { order: string; value: string | null; selection: string | null };

const DELAY = 1500;

const content = {
  ko: {
    practice: '실습',
    instructions:
      'S17 메모에 글을 적고 “순서 뒤집기”를 눌러 값이 같은 회차를 따라가는지 보세요. “1.5초 뒤 순서 뒤집기”를 누르고 바로 S17 메모로 돌아가 값 · 선택 범위 · 초점을 관찰합니다. 그다음 행을 지워 초점이 가는 곳을 보고, 설명 편집 대상을 바꿨다가 되돌려 봅니다. 가상의 회차입니다.',
    list: '회차 메모 (교육 예시)',
    memo: (id: string) => `${id} 메모`,
    remove: (id: string) => `${id} 행 지우기`,
    empty: '회차가 없습니다. “회차 추가”로 다시 만들 수 있습니다.',
    reverse: '순서 뒤집기',
    later: '1.5초 뒤 순서 뒤집기',
    add: '회차 추가',
    reset: '처음 상태로',
    scheduled: '1.5초 뒤에 순서를 뒤집습니다.',
    reversed: '순서를 뒤집었습니다.',
    removed: (id: string) => `${id} 행을 지웠습니다.`,
    detail: '설명을 편집할 회차 (교육 예시)',
    pick: (id: string) => `${id} 설명 편집`,
    description: (id: string) => `${id} 설명`,
    restore: '비운 초안 되돌리기',
    cleared: (id: string) => `${id} 설명 초안을 비웠습니다. 되돌릴 수 있습니다.`,
    restored: (id: string) => `${id} 설명 초안을 되돌렸습니다.`,
    observed: '페이지가 읽은 DOM과 상태',
    order: '목록의 DOM 순서',
    value: 'S17 메모의 값',
    selection: 'S17 메모의 선택 범위 (시작–끝)',
    blank: '(비어 있음)',
    noRow: '(행이 없음)',
    updates: '순서를 뒤집은 횟수',
    last: '마지막 초점 처리',
    outcomes: {
      none: '아직 없음',
      untouched: '초점이 목록의 입력 밖에 있어 옮기지 않음',
      kept: '갱신 뒤에도 같은 입력에 초점이 남음',
      restored: '갱신 중 놓친 초점을 같은 입력으로 되돌림',
      next: '지운 행의 다음 행 입력으로 옮김',
      previous: '지운 행의 이전 행 입력으로 옮김',
      add: '행이 없어 “회차 추가” 버튼으로 옮김',
    },
    target: '설명 편집 대상',
    stash: '비운 초안',
    none: '없음',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Type into the S17 note and press “Reverse order” to see the value follow the same session. Press “Reverse order after 1.5 seconds”, go straight back to the S17 note, and observe the value, selection range, and focus. Then remove rows to see where focus goes, and switch the description target and switch back. The sessions are fictional.',
    list: 'Session notes (teaching example)',
    memo: (id: string) => `${id} note`,
    remove: (id: string) => `Remove the ${id} row`,
    empty: 'There are no sessions. You can make one again with “Add a session”.',
    reverse: 'Reverse order',
    later: 'Reverse order after 1.5 seconds',
    add: 'Add a session',
    reset: 'Back to start',
    scheduled: 'The order will be reversed in 1.5 seconds.',
    reversed: 'The order was reversed.',
    removed: (id: string) => `The ${id} row was removed.`,
    detail: 'Session whose description to edit (teaching example)',
    pick: (id: string) => `Edit ${id} description`,
    description: (id: string) => `${id} description`,
    restore: 'Restore the cleared draft',
    cleared: (id: string) => `The ${id} description draft was cleared. You can restore it.`,
    restored: (id: string) => `The ${id} description draft was restored.`,
    observed: 'DOM and state the page read',
    order: 'DOM order of the list',
    value: 'Value of the S17 note',
    selection: 'Selection range of the S17 note (start–end)',
    blank: '(empty)',
    noRow: '(no row)',
    updates: 'Times the order was reversed',
    last: 'Last focus handling',
    outcomes: {
      none: 'None yet',
      untouched: 'Focus was outside the list’s fields, so nothing was moved',
      kept: 'Focus stayed on the same field after the update',
      restored: 'Focus dropped during the update was returned to the same field',
      next: 'Moved to the field of the row after the removed one',
      previous: 'Moved to the field of the row before the removed one',
      add: 'No rows left, so moved to the “Add a session” button',
    },
    target: 'Description target',
    stash: 'Cleared draft',
    none: 'None',
    focus: 'document.activeElement',
  },
};

type Copy = (typeof content)['ko'];

/** 메모 한 줄. 적는 중인 값은 이 컴포넌트의 state라, 같은 key로 다시 그리는 동안 유지된다. */
const MemoRow = ({ id, c, onRemove }: { id: SessionId; c: Copy; onRemove: () => void }) => {
  const [draft, setDraft] = useState('');

  return (
    <li
      data-session={id}
      className="flex flex-wrap items-end gap-sm rounded-sm border border-stroke-light p-md"
    >
      <label className="flex min-w-0 flex-1 basis-[10rem] flex-col gap-xs">
        {c.memo(id)}
        <input
          className={fieldClass}
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      <button type="button" className={cx(controlClass, buttonClass)} onClick={onRemove}>
        {c.remove(id)}
      </button>
    </li>
  );
};

/** 설명 편집기. key가 바뀌면 새로 만들어져 seed에서 다시 시작한다. */
const DetailEditor = ({
  label,
  seed,
  onDraft,
}: {
  label: string;
  seed: string;
  onDraft: (value: string) => void;
}) => {
  const [draft, setDraft] = useState(seed);

  return (
    <label className="flex flex-col gap-xs">
      {label}
      <input
        className={fieldClass}
        autoComplete="off"
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          onDraft(event.target.value);
        }}
      />
    </label>
  );
};

/** 16.3 실습. 같은 key로 다시 그릴 때와 key를 바꿔 새로 만들 때의 값과 초점을 견준다. */
export const FocusLifetimeDemo = () => {
  const c = useLang(content);
  const [order, setOrder] = useState<readonly SessionId[]>(SESSION_IDS);
  const [generation, setGeneration] = useState(0);
  const [detailGeneration, setDetailGeneration] = useState(0);
  const [updates, setUpdates] = useState(0);
  const [outcome, setOutcome] = useState<Outcome>('none');
  const [status, setStatus] = useState('');
  const [target, setTarget] = useState<DetailId>('S17');
  const [seed, setSeed] = useState('');
  const [stash, setStash] = useState<{ id: DetailId; draft: string } | null>(null);
  const [reading, setReading] = useState<Reading | null>(null);
  const [active, refresh] = useActiveElement();
  const list = useRef<HTMLUListElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const pending = useRef<Pending | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef('');

  const missing = SESSION_IDS.filter((id) => !order.includes(id));

  const read = useCallback(() => {
    const rows = [...(list.current?.querySelectorAll('[data-session]') ?? [])];
    const field = list.current?.querySelector<HTMLInputElement>('[data-session="S17"] input');
    setReading({
      order: rows.map((row) => row.getAttribute('data-session')).join(', '),
      value: field ? field.value : null,
      selection: field ? `${field.selectionStart}–${field.selectionEnd}` : null,
    });
  }, []);

  /** 타이머는 다시 누르거나 페이지를 떠날 때 정리한다. */
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    document.addEventListener('selectionchange', read);
    document.addEventListener('input', read);
    return () => {
      document.removeEventListener('selectionchange', read);
      document.removeEventListener('input', read);
    };
  }, [read]);

  useEffect(() => {
    const todo = pending.current;
    pending.current = null;
    if (todo?.kind === 'removed') {
      const next =
        todo.target === 'add'
          ? addButton.current
          : list.current?.querySelector<HTMLElement>(`[data-session="${todo.target}"] input`);
      next?.focus();
      setOutcome(todo.how);
    }
    if (todo?.kind === 'updated') {
      const { field, start, end } = todo;
      if (!field) setOutcome('untouched');
      else if (document.activeElement === field) setOutcome('kept');
      else if (field.isConnected && document.activeElement === document.body) {
        // 놓친 초점만 되돌린다. 사용자가 다른 곳으로 옮겨 갔으면 끌어오지 않는다.
        field.focus();
        field.setSelectionRange(start, end);
        setOutcome('restored');
      } else setOutcome('untouched');
    }
    read();
    refresh();
  }, [order, generation, read, refresh]);

  const reverse = () => {
    const element = document.activeElement;
    const field =
      element instanceof HTMLInputElement && list.current?.contains(element) ? element : null;
    pending.current = {
      kind: 'updated',
      field,
      start: field?.selectionStart ?? null,
      end: field?.selectionEnd ?? null,
    };
    setOrder((current) => [...current].reverse());
    setUpdates((n) => n + 1);
    setStatus(c.reversed);
  };

  const reverseLater = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(reverse, DELAY);
    setStatus(c.scheduled);
  };

  const remove = (id: SessionId) => {
    const index = order.indexOf(id);
    const next = order[index + 1];
    const previous = order[index - 1];
    pending.current = next
      ? { kind: 'removed', target: next, how: 'next' }
      : previous
        ? { kind: 'removed', target: previous, how: 'previous' }
        : { kind: 'removed', target: 'add', how: 'add' };
    setOrder(order.filter((item) => item !== id));
    setStatus(c.removed(id));
  };

  const add = () => {
    if (missing.length > 0) setOrder([...order, missing[0]]);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setOrder(SESSION_IDS);
    setGeneration((n) => n + 1);
    setDetailGeneration((n) => n + 1);
    setUpdates(0);
    setOutcome('none');
    setStatus('');
    setTarget('S17');
    setSeed('');
    setStash(null);
    latest.current = '';
  };

  const pick = (id: DetailId) => {
    if (id === target) return;
    const draft = latest.current;
    setStash(draft ? { id: target, draft } : null);
    setStatus(draft ? c.cleared(target) : '');
    latest.current = '';
    setSeed('');
    setTarget(id);
  };

  const restore = () => {
    if (!stash) return;
    // 되돌리며 밀려나는 지금의 초안도 같은 자리에 보관해, 다시 되돌릴 수 있게 한다.
    const current = latest.current;
    setStash(current ? { id: target, draft: current } : null);
    latest.current = stash.draft;
    setSeed(stash.draft);
    setTarget(stash.id);
    setDetailGeneration((n) => n + 1);
    setStatus(c.restored(stash.id));
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-md text-xsm">
        <ul key={generation} ref={list} aria-label={c.list} className="flex flex-col gap-sm">
          {order.map((id) => (
            <MemoRow key={id} id={id} c={c} onRemove={() => remove(id)} />
          ))}
        </ul>
        {order.length === 0 && <p>{c.empty}</p>}
        <div className="flex flex-wrap gap-sm">
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reverse}>
            {c.reverse}
          </button>
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reverseLater}>
            {c.later}
          </button>
          <button
            ref={addButton}
            type="button"
            aria-disabled={missing.length === 0}
            className={cx(controlClass, buttonClass)}
            onClick={add}
          >
            {c.add}
          </button>
        </div>
        <div role="group" aria-label={c.detail} className="flex flex-col gap-sm">
          <div className="flex flex-wrap gap-sm">
            {(['S17', 'S18'] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={target === id}
                className={cx(controlClass, buttonClass)}
                onClick={() => pick(id)}
              >
                {c.pick(id)}
              </button>
            ))}
            <button
              type="button"
              aria-disabled={!stash}
              className={cx(controlClass, buttonClass)}
              onClick={restore}
            >
              {c.restore}
            </button>
          </div>
          <DetailEditor
            key={`${target}:${detailGeneration}`}
            label={c.description(target)}
            seed={seed}
            onDraft={(value) => {
              latest.current = value;
            }}
          />
        </div>
        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {status}
        </p>
        <div>
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reset}>
            {c.reset}
          </button>
        </div>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.order, reading?.order ?? ''],
          [c.value, reading ? (reading.value === null ? c.noRow : reading.value || c.blank) : ''],
          [c.selection, reading ? (reading.selection ?? c.noRow) : ''],
          [c.updates, updates],
          [c.last, c.outcomes[outcome]],
          [c.target, target],
          [c.stash, stash ? `${stash.id}: ${stash.draft}` : c.none],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
