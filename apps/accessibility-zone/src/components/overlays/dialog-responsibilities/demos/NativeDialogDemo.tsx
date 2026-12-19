'use client';

import { useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { readDialog } from '@/components/overlays/shared/readDialog';
import {
  dialogActionsClass,
  dialogTitleClass,
  inlineDialogClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

type Kind = 'show' | 'showModal';
type Snapshot = { open: string; modal: string };
const closed: Snapshot = { open: 'false', modal: 'false' };

const content = {
  ko: {
    practice: '실습',
    instructions:
      '두 창을 차례로 열어 창 안의 값을 읽고, 열린 동안 배경 버튼과 Tab을 써 보세요. 가상의 화면이고 아무것도 저장하지 않습니다.',
    open: { show: 'show()로 메모 창 열기', showModal: 'showModal()로 확인 창 열기' },
    title: { show: '메모 창 (교육 예시)', showModal: '확인 창 (교육 예시)' },
    text: {
      show: '이 창은 show()로 열었습니다. 창 밖의 버튼을 그대로 쓸 수 있습니다.',
      showModal: '이 창은 showModal()로 열었습니다. 닫기 전에는 창 밖을 쓸 수 없습니다.',
    },
    close: '닫기',
    now: '지금 이 창의 DOM',
    background: '배경 버튼',
    count: (n: number) => `배경 버튼을 누른 횟수: ${n}`,
    observed: '페이지가 읽은 DOM과 상태',
    openAttr: 'open 속성',
    modal: ':modal 일치',
    showRow: 'show() 창의 open · :modal',
    modalRow: 'showModal() 창의 open · :modal',
    pressed: '배경 버튼을 누른 횟수',
    closedBy: '마지막으로 닫힌 방식',
    reasons: { button: '닫기 버튼', request: '닫기 요청 (Escape 등)' },
    focus: 'document.activeElement',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Open the two windows in turn, read the values inside, and use the background button and Tab while each is open. The screen is fictional and nothing is stored.',
    open: {
      show: 'Open the note window with show()',
      showModal: 'Open the confirm window with showModal()',
    },
    title: {
      show: 'Note window (teaching example)',
      showModal: 'Confirm window (teaching example)',
    },
    text: {
      show: 'This window was opened with show(). Buttons outside it still work.',
      showModal: 'This window was opened with showModal(). Nothing outside works until it closes.',
    },
    close: 'Close',
    now: 'DOM of this window now',
    background: 'Background button',
    count: (n: number) => `Background button presses: ${n}`,
    observed: 'DOM and state the page read',
    openAttr: 'open attribute',
    modal: 'Matches :modal',
    showRow: 'open and :modal of the show() window',
    modalRow: 'open and :modal of the showModal() window',
    pressed: 'Background button presses',
    closedBy: 'How it closed last',
    reasons: { button: 'Close button', request: 'Close request (Escape and the like)' },
    focus: 'document.activeElement',
    none: 'None',
  },
};

/**
 * 대화상자 두 개를 각각 show()와 showModal()로 연다. 같은 인스턴스에 두 메서드를 섞어 부르지 않는다.
 * 열린 창 안에 그 순간의 open · :modal · 활성 요소를 적어, 배경을 읽지 않고도 확인할 수 있게 한다.
 */
export const NativeDialogDemo = () => {
  const c = useLang(content);
  const id = useId();
  const refs = {
    show: useRef<HTMLDialogElement>(null),
    showModal: useRef<HTMLDialogElement>(null),
  };
  const requested = useRef(false);
  const [active] = useActiveElement();
  const [read, setRead] = useState<Record<Kind, Snapshot>>({ show: closed, showModal: closed });
  const [pressed, setPressed] = useState(0);
  const [closedBy, setClosedBy] = useState<'button' | 'request' | null>(null);

  const sync = () =>
    setRead({ show: readDialog(refs.show.current), showModal: readDialog(refs.showModal.current) });

  const open = (kind: Kind) => {
    const dialog = refs[kind].current;
    if (!dialog || dialog.open) return;
    requested.current = false;
    if (kind === 'show') dialog.show();
    else dialog.showModal();
    sync();
  };

  const onClose = () => {
    setClosedBy(requested.current ? 'request' : 'button');
    requested.current = false;
    sync();
  };

  const pair = (snapshot: Snapshot) => (
    <code>
      {snapshot.open} · {snapshot.modal}
    </code>
  );

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-wrap gap-sm">
        {(['show', 'showModal'] as const).map((kind) => (
          <button key={kind} type="button" onClick={() => open(kind)} className={controlClass}>
            {c.open[kind]}
          </button>
        ))}
        <button type="button" onClick={() => setPressed(pressed + 1)} className={controlClass}>
          {c.background}
        </button>
      </div>
      <p className="text-xsm">{c.count(pressed)}</p>

      {(['show', 'showModal'] as const).map((kind) => (
        <dialog
          key={kind}
          ref={refs[kind]}
          aria-labelledby={`${id}-${kind}`}
          onCancel={() => {
            requested.current = true;
          }}
          onClose={onClose}
          className={kind === 'show' ? inlineDialogClass : modalClass}
        >
          <h3 id={`${id}-${kind}`} className={dialogTitleClass}>
            {c.title[kind]}
          </h3>
          <p className="mt-sm">{c.text[kind]}</p>
          <dl className="mt-md grid gap-x-lg gap-y-xs sm:grid-cols-[10rem_1fr]">
            <dt className="col-span-full font-semiBold">{c.now}</dt>
            <dt className="text-text-light">{c.openAttr}</dt>
            <dd>
              <code>{read[kind].open}</code>
            </dd>
            <dt className="text-text-light">{c.modal}</dt>
            <dd>
              <code>{read[kind].modal}</code>
            </dd>
            <dt className="text-text-light">{c.focus}</dt>
            <dd className="break-words">
              <code>{active}</code>
            </dd>
          </dl>
          <div className={dialogActionsClass}>
            <button
              type="button"
              onClick={() => refs[kind].current?.close()}
              className={controlClass}
            >
              {c.close}
            </button>
          </div>
        </dialog>
      ))}

      <ObservedPanel
        title={c.observed}
        rows={[
          [c.showRow, pair(read.show)],
          [c.modalRow, pair(read.showModal)],
          [c.pressed, String(pressed)],
          [c.closedBy, closedBy ? c.reasons[closedBy] : c.none],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
