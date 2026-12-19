'use client';

import { useEffect, useId, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import {
  dialogActionsClass,
  dialogTitleClass,
  popoverClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '버튼으로 도움말을 열고 Tab으로 안의 링크까지 간 뒤, Escape로 닫아 보세요. 다시 열어 이번에는 바깥의 메모 칸을 눌러 닫습니다. 가상의 행사입니다.',
    trigger: '입장 조건 자세히',
    title: '입장 조건 (교육 예시)',
    text: '행사 시작 30분 전부터 입장합니다. 신청자 본인만 입장하고, 입장권은 화면으로 보여 주면 됩니다.',
    link: '이 페이지의 popover 설명으로 가기',
    close: '닫기',
    fallback: '이 브라우저는 popover를 지원하지 않아 도움말을 본문에 그대로 보여 줍니다.',
    after: '다음 메모',
    observed: '페이지가 읽은 DOM과 상태',
    supported: 'popover 지원',
    open: '도움말이 열려 있는지 (toggle 이벤트)',
    toggles: '열리고 닫힌 횟수',
    focus: 'document.activeElement',
    yes: '예',
    no: '아니요',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Open the help with the button, Tab to the link inside, and close it with Escape. Open it again and this time close it by pressing the note field outside. The event is fictional.',
    trigger: 'Entry conditions in detail',
    title: 'Entry conditions (teaching example)',
    text: 'Entry opens 30 minutes before the event. Only the applicant may enter, and the pass can be shown on a screen.',
    link: 'Go to the popover explanation on this page',
    close: 'Close',
    fallback: 'This browser does not support popover, so the help is shown in the page as is.',
    after: 'Next note',
    observed: 'DOM and state the page read',
    supported: 'popover support',
    open: 'Whether the help is open (toggle event)',
    toggles: 'Times it opened and closed',
    focus: 'document.activeElement',
    yes: 'Yes',
    no: 'No',
  },
};

/**
 * 링크가 든 도움말을 버튼과 popover="auto"로 연다. 여닫기 · Escape · 바깥 누르기 · 초점은 브라우저가 맡고, 페이지는 toggle 이벤트만 듣는다.
 * popover를 모르는 브라우저에서는 같은 내용을 본문에 그대로 보여 준다.
 */
export const PopoverHelpDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [active] = useActiveElement();
  const [supported, setSupported] = useState(true);
  const [open, setOpen] = useState(false);
  const [toggles, setToggles] = useState(0);

  useEffect(() => {
    setSupported('popover' in HTMLElement.prototype);
  }, []);

  const body = (
    <>
      <h3 id={`${id}-title`} className={dialogTitleClass}>
        {c.title}
      </h3>
      <p className="mt-sm">{c.text}</p>
      <p className="mt-sm">
        <a href="#popover-for-controls">{c.link}</a>
      </p>
    </>
  );

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      {supported ? (
        <div>
          <button type="button" popoverTarget={`${id}-help`} className={controlClass}>
            {c.trigger}
          </button>
          <div
            id={`${id}-help`}
            popover="auto"
            role="group"
            aria-labelledby={`${id}-title`}
            onToggle={(event) => {
              setOpen(event.newState === 'open');
              setToggles((count) => count + 1);
            }}
            className={popoverClass}
          >
            {body}
            <div className={dialogActionsClass}>
              <button
                type="button"
                popoverTarget={`${id}-help`}
                popoverTargetAction="hide"
                className={controlClass}
              >
                {c.close}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="group"
          aria-labelledby={`${id}-title`}
          className="rounded-sm border border-stroke-light p-md text-xsm"
        >
          <p className="mb-sm text-text-light">{c.fallback}</p>
          {body}
        </div>
      )}
      <label className="flex flex-col gap-xs text-xsm">
        {c.after}
        <input className="w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm" />
      </label>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.supported, supported ? c.yes : c.no],
          [c.open, open ? c.yes : c.no],
          [c.toggles, String(toggles)],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
