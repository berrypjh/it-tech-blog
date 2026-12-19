'use client';

import { useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { X } from 'lucide-react';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { describeElement, useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { autofocusRef } from '@/components/overlays/shared/autofocusRef';
import { readDialog } from '@/components/overlays/shared/readDialog';
import {
  dialogActionsClass,
  dialogTitleClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

type Kind = 'name' | 'terms' | 'delete';
type Reason = 'close' | 'cancel' | 'escape' | 'confirm';
type Report = { kind: Kind; first: string; reason: Reason | null; open: string; modal: string };

const kinds: Kind[] = ['name', 'terms', 'delete'];

const content = {
  ko: {
    practice: '실습',
    instructions:
      '세 모달을 열어 처음 초점을 확인하고, 닫기 버튼 · 취소 · Escape · 확인으로 각각 닫아 보세요. 신청은 가상의 자료이고 삭제는 모형이라 아무것도 지워지지 않습니다.',
    applicant: '신청자 이름',
    defaultName: '김하늘',
    open: { name: '이름 수정', terms: '참가 약관', delete: '신청 삭제' },
    title: { name: '이름 수정', terms: '참가 약관', delete: '신청 삭제' },
    field: '신청자 이름',
    deleteText: (name: string) => `${name} 님의 신청을 삭제합니다. 되돌릴 수 없습니다.`,
    terms: [
      {
        heading: '입장',
        items: ['행사 시작 30분 전부터 입장합니다.', '신청자 본인만 입장합니다.'],
      },
      {
        heading: '취소',
        items: ['행사 전날까지 취소할 수 있습니다.', '취소한 자리는 대기자에게 넘어갑니다.'],
      },
      {
        heading: '기록',
        items: ['행사 사진에 참가자가 나올 수 있습니다.', '원하지 않으면 안내 데스크에 알립니다.'],
      },
    ],
    close: '닫기',
    cancel: '취소',
    confirm: { name: '저장', terms: '확인했습니다', delete: '삭제' },
    first: '열릴 때 초점을 받은 요소',
    background: '배경 버튼',
    results: {
      name: (name: string) => `이름을 “${name}”(으)로 저장했습니다.`,
      terms: () => '약관을 확인했습니다.',
      delete: () => '신청을 삭제했습니다. (모형)',
      dismissed: '닫았습니다. 바뀐 것이 없습니다.',
    },
    observed: '페이지가 읽은 DOM과 상태',
    last: '마지막으로 연 모달',
    state: '그 모달의 open · :modal',
    reason: '닫힌 방식',
    reasons: { close: '닫기 버튼', cancel: '취소', escape: 'Escape', confirm: '확인' },
    applied: '저장을 반영한 횟수',
    pressed: '배경 버튼을 누른 횟수',
    inert: '본문에 남은 inert 속성',
    count: (n: number) => `${n}개`,
    focus: 'document.activeElement',
    none: '없음',
    stillOpen: '열려 있음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Open the three modals to check initial focus, and close each with the close button, cancel, Escape, and confirm. The application is fictional and deleting is a model, so nothing is removed.',
    applicant: 'Applicant name',
    defaultName: 'Haneul Kim',
    open: { name: 'Edit name', terms: 'Terms of participation', delete: 'Delete application' },
    title: { name: 'Edit name', terms: 'Terms of participation', delete: 'Delete application' },
    field: 'Applicant name',
    deleteText: (name: string) => `This deletes ${name}’s application. It cannot be undone.`,
    terms: [
      {
        heading: 'Entry',
        items: ['Entry opens 30 minutes before the event.', 'Only the applicant may enter.'],
      },
      {
        heading: 'Cancellation',
        items: [
          'You can cancel until the day before.',
          'A cancelled seat goes to the waiting list.',
        ],
      },
      {
        heading: 'Records',
        items: [
          'Participants may appear in event photos.',
          'Tell the help desk if you do not want that.',
        ],
      },
    ],
    close: 'Close',
    cancel: 'Cancel',
    confirm: { name: 'Save', terms: 'I have read this', delete: 'Delete' },
    first: 'Element focused on opening',
    background: 'Background button',
    results: {
      name: (name: string) => `Saved the name as “${name}”.`,
      terms: () => 'The terms were acknowledged.',
      delete: () => 'The application was deleted. (model)',
      dismissed: 'Closed. Nothing changed.',
    },
    observed: 'DOM and state the page read',
    last: 'Modal opened last',
    state: 'open and :modal of that modal',
    reason: 'How it closed',
    reasons: { close: 'Close button', cancel: 'Cancel', escape: 'Escape', confirm: 'Confirm' },
    applied: 'Times a save was applied',
    pressed: 'Background button presses',
    inert: 'inert attributes left in main',
    count: (n: number) => `${n}`,
    focus: 'document.activeElement',
    none: 'None',
    stillOpen: 'Open',
  },
};

type Strings = (typeof content)['ko'];

/**
 * 모달 하나와 그것을 여는 버튼. 닫는 길(닫기 버튼 · 취소 · Escape · 확인)은 모두 close 이벤트 한 곳에서 정리한다.
 * 처음 초점은 종류마다 다른 요소의 autofocus가 정하고, 열린 직후의 활성 요소를 창 안에 적는다.
 */
const Scenario = ({
  kind,
  c,
  name,
  onReport,
}: {
  kind: Kind;
  c: Strings;
  name: string;
  onReport: (report: Report, draft: string) => void;
}) => {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const escaped = useRef(false);
  const [draft, setDraft] = useState(name);
  const [first, setFirst] = useState('');

  const report = (reason: Reason | null, focused: string) =>
    onReport({ kind, first: focused, reason, ...readDialog(dialog.current) }, draft.trim());

  const open = () => {
    const el = dialog.current;
    if (!el || el.open) return;
    escaped.current = false;
    el.returnValue = '';
    setDraft(name);
    el.showModal();
    const focused = describeElement(document.activeElement);
    setFirst(focused);
    report(null, focused);
  };

  const onClose = () => {
    const value = dialog.current?.returnValue;
    const reason: Reason =
      value === 'confirm'
        ? 'confirm'
        : value === 'close'
          ? 'close'
          : escaped.current
            ? 'escape'
            : 'cancel';
    report(reason, first);
  };

  const close = (value: 'close' | 'cancel') => dialog.current?.close(value);

  return (
    <>
      <button type="button" onClick={open} className={controlClass}>
        {c.open[kind]}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={kind === 'delete' ? `${id}-text` : undefined}
        onCancel={() => {
          escaped.current = true;
        }}
        onClose={onClose}
        className={modalClass}
      >
        <form method="dialog" className="flex flex-col gap-md">
          <div className="flex items-start justify-between gap-md">
            <h3
              id={`${id}-title`}
              tabIndex={kind === 'terms' ? -1 : undefined}
              ref={kind === 'terms' ? autofocusRef : undefined}
              className={dialogTitleClass}
            >
              {c.title[kind]}
            </h3>
            <button
              type="button"
              aria-label={c.close}
              onClick={() => close('close')}
              className={controlClass}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {kind === 'name' && (
            <label className="flex flex-col gap-xs">
              {c.field}
              <input
                ref={autofocusRef}
                required
                pattern=".*\S.*"
                autoComplete="off"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
              />
            </label>
          )}
          {kind === 'terms' &&
            c.terms.map((section) => (
              <section key={section.heading}>
                <h4 className="font-semiBold">{section.heading}</h4>
                <ul className="list-disc pl-xl">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          {kind === 'delete' && <p id={`${id}-text`}>{c.deleteText(name)}</p>}

          <p className="text-xxsm text-text-light">
            {c.first}: <code>{first}</code>
          </p>
          <div className={dialogActionsClass}>
            <button
              type="button"
              ref={kind === 'delete' ? autofocusRef : undefined}
              onClick={() => close('cancel')}
              className={controlClass}
            >
              {c.cancel}
            </button>
            <button value="confirm" className={controlClass}>
              {c.confirm[kind]}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
};

/** 처음 초점의 자리가 서로 다른 모달 셋과, 여닫은 결과를 밖에서 다시 읽은 관찰 값. */
export const ModalFocusDemo = () => {
  const c = useLang(content);
  const [active] = useActiveElement();
  const [saved, setSaved] = useState<string | null>(null);
  const [applied, setApplied] = useState(0);
  const [pressed, setPressed] = useState(0);
  const [last, setLast] = useState<Report | null>(null);
  const [result, setResult] = useState('');
  const [inert, setInert] = useState(0);
  const name = saved ?? c.defaultName;

  const onReport = (report: Report, draft: string) => {
    setLast(report);
    setInert(document.querySelector('main')?.querySelectorAll('[inert]').length ?? 0);
    if (report.reason === null) return setResult('');
    if (report.reason !== 'confirm') return setResult(c.results.dismissed);
    if (report.kind === 'name') {
      setSaved(draft);
      setApplied((count) => count + 1);
    }
    setResult(c.results[report.kind](draft));
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <p className="text-xsm">
        {c.applicant}: <strong className="text-text-default">{name}</strong>
      </p>
      <div className="flex flex-wrap gap-sm">
        {kinds.map((kind) => (
          <Scenario key={kind} kind={kind} c={c} name={name} onReport={onReport} />
        ))}
        <button type="button" onClick={() => setPressed(pressed + 1)} className={controlClass}>
          {c.background}
        </button>
      </div>
      <p role="status" className="text-xsm">
        {result}
      </p>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.last, last ? c.title[last.kind] : c.none],
          [c.state, last ? <code key="s">{`${last.open} · ${last.modal}`}</code> : c.none],
          [c.first, last ? <code key="i">{last.first}</code> : c.none],
          [c.reason, last ? (last.reason ? c.reasons[last.reason] : c.stillOpen) : c.none],
          [c.applied, String(applied)],
          [c.pressed, String(pressed)],
          [c.inert, c.count(inert)],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
