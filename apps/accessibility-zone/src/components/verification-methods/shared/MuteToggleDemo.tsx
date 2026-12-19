'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

const content = {
  ko: {
    label: '실습',
    reset: '처음 상태로',
    mute: 'S17 알림 음소거',
    state: '현재 상태',
    on: '음소거 적용',
    off: '음소거 해제',
    fictional: 'S17은 가상의 회차입니다. 소리를 내거나 알림 권한을 묻지 않습니다.',
    observed: '이 버튼에서 읽은 값',
    rows: {
      pressed: '“S17 알림 음소거”의 aria-pressed',
      text: '보이는 상태 문구',
      focus: 'document.activeElement',
    },
    count: '전환 횟수 (컴포넌트 내부 카운터, DOM에서 읽은 값이 아님)',
    reveal: '풀이 보기',
  },
  en: {
    label: 'Exercise',
    reset: 'Reset',
    mute: 'Mute S17 notifications',
    state: 'Current state',
    on: 'muted',
    off: 'not muted',
    fictional:
      'S17 is a fictional session. Nothing plays a sound or asks for notification permission.',
    observed: 'Values read from this button',
    rows: {
      pressed: 'aria-pressed of “Mute S17 notifications”',
      text: 'Visible state text',
      focus: 'document.activeElement',
    },
    count: 'Toggle count (the component’s internal counter, not read from the DOM)',
    reveal: 'Show solution',
  },
};

/**
 * 가상 회차 S17의 음소거 토글. 네이티브 button의 click 한 경로로 상태를 바꾸므로 Enter · Space · 클릭이 같은 일을 한다.
 * 이름은 두 상태에서 같고, aria-pressed와 보이는 문구가 함께 바뀐다. 관찰 값은 상태가 바뀐 뒤 실제 DOM에서 읽는다.
 */
export const MuteToggleDemo = ({
  instructions,
  withCount = false,
  children,
}: {
  instructions: string;
  withCount?: boolean;
  children: React.ReactNode;
}) => {
  const c = useLang(content);
  const button = useRef<HTMLButtonElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const [active] = useActiveElement();
  const [muted, setMuted] = useState(false);
  const [count, setCount] = useState(0);
  const [read, setRead] = useState({ pressed: '', text: '' });

  useEffect(() => {
    setRead({
      pressed: button.current?.getAttribute('aria-pressed') ?? '',
      text: status.current?.textContent ?? '',
    });
  }, [muted, c]);

  const toggle = () => {
    setMuted(!muted);
    setCount(count + 1);
  };

  const reset = () => {
    setMuted(false);
    setCount(0);
  };

  return (
    <PracticeFrame label={c.label} instructions={instructions}>
      <p className="text-xsm text-text-light">{c.fictional}</p>
      <div className="flex flex-wrap items-center gap-sm">
        <button type="button" onClick={reset} className={controlClass}>
          {c.reset}
        </button>
        <button
          ref={button}
          id="s17-mute"
          type="button"
          aria-pressed={muted}
          onClick={toggle}
          className={controlClass}
        >
          {c.mute}
        </button>
        <p ref={status} id="s17-mute-state" className="text-xsm text-text-default">
          {c.state}: {muted ? c.on : c.off}
        </p>
      </div>

      <ObservedPanel
        title={c.observed}
        rows={[
          [c.rows.pressed, <code key="p">{read.pressed}</code>],
          [c.rows.text, <code key="t">{read.text}</code>],
          [c.rows.focus, <code key="f">{active}</code>],
        ]}
      />
      {withCount && (
        <p id="s17-mute-count" className="text-xsm text-text-default">
          {c.count}: <code>{count}</code>
        </p>
      )}

      <details className="rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <div className="mt-sm flex flex-col gap-sm">{children}</div>
      </details>
    </PracticeFrame>
  );
};
