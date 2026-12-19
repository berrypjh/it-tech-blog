'use client';

import { createElement, useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { buttonClass } from '@/components/react-rendering/shared/sessions';
import { controlClass } from '@/components/widgets/shared/styles';

import { describeNode } from '../../shared/describeNode';

import { defineNoticeElement, NOTICE_CHANGE, NOTICE_TAG } from './noticeElement';

type Ready = 'pending' | 'ready' | 'failed';
type Pair = { outer: string; inner: string };
type Observed = { now: Pair; last: Pair; target: string; first: string };

const none: Pair = { outer: '', inner: '' };

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 두 체크박스를 지나며 바깥과 안의 activeElement를 견주어 보세요. Space로 켜고, Tab으로 나갔다가 Shift+Tab으로 돌아옵니다. 가상의 행사이고 아무것도 보내지 않습니다.',
    lightLegend: '일반 문서 트리',
    shadowLegend: 'Shadow 트리 (open)',
    label: 'S17 알림 받기',
    hint: '행사 전날 오후 6시에 한 번 보냅니다.',
    slot: '바깥 문서에서 온 안내 글자',
    lightState: (on: boolean) => `일반 문서 트리의 알림 상태: ${on ? '받음' : '받지 않음'}`,
    shadowState: (on: boolean) => `Shadow 트리의 알림 상태: ${on ? '받음' : '받지 않음'}`,
    failed:
      '이 브라우저에서는 사용자 정의 요소를 만들지 못했습니다. 일반 문서 트리의 입력과 아래 풀이로 계속할 수 있습니다.',
    reset: '처음 상태로',
    observed: '페이지가 읽은 DOM과 초점',
    root: 'host.shadowRoot',
    rootOpen: 'open root 있음',
    rootNone: '아직 없음',
    nowOuter: '지금: document.activeElement',
    nowInner: '지금: host.shadowRoot.activeElement',
    lastOuter: '예제 안에서의 마지막: document.activeElement',
    lastInner: '예제 안에서의 마지막: host.shadowRoot.activeElement',
    target: '문서에서 들은 마지막 focusin의 target',
    first: '그 이벤트 composedPath()의 첫 항목',
    empty: '아직 없음',
    note: '이 값은 DOM과 초점에서 읽었습니다. 화면 낭독기의 읽기 커서 위치나 발화는 알려 주지 않습니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab through the two checkboxes and compare the outer and inner activeElement. Turn one on with Space, Tab out, and come back with Shift+Tab. The event is fictional and nothing is sent.',
    lightLegend: 'Regular document tree',
    shadowLegend: 'Shadow tree (open)',
    label: 'Get S17 reminders',
    hint: 'Sent once at 6 p.m. the day before the event.',
    slot: 'Note text from the outer document',
    lightState: (on: boolean) =>
      `Reminder state in the regular document tree: ${on ? 'on' : 'off'}`,
    shadowState: (on: boolean) => `Reminder state in the shadow tree: ${on ? 'on' : 'off'}`,
    failed:
      'This browser could not create the custom element. You can continue with the field in the regular document tree and the solution below.',
    reset: 'Reset',
    observed: 'DOM and focus read by the page',
    root: 'host.shadowRoot',
    rootOpen: 'open root present',
    rootNone: 'not yet',
    nowOuter: 'Now: document.activeElement',
    nowInner: 'Now: host.shadowRoot.activeElement',
    lastOuter: 'Last inside the example: document.activeElement',
    lastInner: 'Last inside the example: host.shadowRoot.activeElement',
    target: 'target of the last focusin heard at the document',
    first: 'First item of that event’s composedPath()',
    empty: 'none yet',
    note: 'These values are read from the DOM and focus. They do not tell where a screen reader’s reading cursor is or what it says.',
  },
};

const fieldsetClass = 'flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md';

/**
 * 17.1 실습. 같은 문서의 체크박스와 실제 open shadow root 안의 체크박스를 나란히 두고,
 * document.activeElement와 host.shadowRoot.activeElement를 함께 적는다.
 * 관찰은 문서의 포커스 이벤트를 듣기만 하고, 예제 안에 초점이 있던 마지막 값을 따로 남긴다.
 */
export const ShadowNoticeDemo = () => {
  const c = useLang(content);
  const id = useId();
  const area = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLElement>(null);
  const [ready, setReady] = useState<Ready>('pending');
  const [light, setLight] = useState(false);
  const [shadow, setShadow] = useState(false);
  const [observed, setObserved] = useState<Observed>({
    now: none,
    last: none,
    target: '',
    first: '',
  });

  useEffect(() => {
    if (!('customElements' in window)) {
      setReady('failed');
      return;
    }
    defineNoticeElement();
    setReady('ready');
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const onChange = (event: Event) => setShadow((event as CustomEvent<boolean>).detail);
    element.addEventListener(NOTICE_CHANGE, onChange);
    return () => element.removeEventListener(NOTICE_CHANGE, onChange);
  }, []);

  useEffect(() => {
    const read = (heard?: { target: string; first: string }) => {
      const active = document.activeElement;
      const now = {
        outer: describeNode(active),
        inner: describeNode(host.current?.shadowRoot?.activeElement),
      };
      const inside = Boolean(area.current?.contains(active));
      setObserved((previous) => ({
        now,
        last: inside ? now : previous.last,
        target: inside && heard ? heard.target : previous.target,
        first: inside && heard ? heard.first : previous.first,
      }));
    };
    // composedPath()는 이벤트가 전달되는 동안에만 값을 가지므로 그 자리에서 읽는다.
    const onFocusIn = (event: FocusEvent) =>
      read({
        target: describeNode(event.target as Element),
        first: describeNode(event.composedPath()[0] as Element),
      });
    const onFocusOut = () => queueMicrotask(read);
    read();
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const reset = () => {
    setLight(false);
    setShadow(false);
    const inner = host.current?.shadowRoot?.querySelector('input');
    if (inner) inner.checked = false;
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={area} className="flex flex-col gap-md text-xsm">
        <fieldset className={fieldsetClass}>
          <legend className="px-xs font-semiBold text-text-default">{c.lightLegend}</legend>
          <div className="flex min-h-[2.75rem] items-center gap-sm">
            <input
              id={`${id}-light`}
              type="checkbox"
              className="h-5 w-5 shrink-0"
              aria-describedby={`${id}-light-hint`}
              checked={light}
              onChange={(event) => setLight(event.target.checked)}
            />
            <label htmlFor={`${id}-light`}>{c.label}</label>
          </div>
          <p id={`${id}-light-hint`}>{c.hint}</p>
          <p className="font-semiBold text-text-default">{c.lightState(light)}</p>
        </fieldset>
        <fieldset className={fieldsetClass}>
          <legend className="px-xs font-semiBold text-text-default">{c.shadowLegend}</legend>
          {createElement(
            NOTICE_TAG,
            { ref: host, 'data-label': c.label, 'data-hint': c.hint },
            <span>{c.slot}</span>,
          )}
          <p className="font-semiBold text-text-default">{c.shadowState(shadow)}</p>
          {ready === 'failed' && <p>{c.failed}</p>}
        </fieldset>
        <div>
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reset}>
            {c.reset}
          </button>
        </div>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.root, ready === 'ready' ? c.rootOpen : c.rootNone],
          [c.nowOuter, observed.now.outer || c.empty],
          [c.nowInner, observed.now.inner || c.empty],
          [c.lastOuter, observed.last.outer || c.empty],
          [c.lastInner, observed.last.inner || c.empty],
          [c.target, observed.target || c.empty],
          [c.first, observed.first || c.empty],
        ]}
      >
        <p className="mt-sm text-text-light">{c.note}</p>
      </ObservedPanel>
    </PracticeFrame>
  );
};
