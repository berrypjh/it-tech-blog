'use client';

import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';
import { createPortal } from 'react-dom';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { autofocusRef } from '@/components/overlays/shared/autofocusRef';
import { readDialog } from '@/components/overlays/shared/readDialog';
import {
  dialogActionsClass,
  dialogTitleClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

import {
  buttonClass,
  fieldClass,
  isSeatCount,
  SESSION_IDS,
  type SessionId,
} from '../../shared/sessions';

type Row = { id: SessionId; seats: number };
type Reason = 'none' | 'saved' | 'cancel' | 'close' | 'deleted' | 'escape';
type Returned = 'none' | 'auto' | 'manual' | 'neighbor' | 'add';
type Reading = { parent: boolean; contained: boolean; count: number; open: string; modal: string };

const initialRows: Row[] = [
  { id: 'S17', seats: 12 },
  { id: 'S18', seats: 8 },
  { id: 'S19', seats: 20 },
];

const content = {
  ko: {
    practice: '실습',
    instructions:
      '“S17 수정”으로 창을 열고 Escape · 취소 · 닫기 · 저장으로 각각 닫아 초점이 돌아오는 곳을 보세요. 그다음 “이 회차 삭제”로 호출한 버튼이 사라졌을 때 초점이 가는 곳을 확인합니다. 가상의 회차이고 아무것도 보내지 않습니다.',
    list: '회차 목록 (교육 예시)',
    row: (row: Row) => `${row.id} · 좌석 ${row.seats}`,
    edit: (id: string) => `${id} 수정`,
    empty: '회차가 없습니다. “회차 추가”로 다시 만들 수 있습니다.',
    add: '회차 추가',
    reset: '처음 상태로',
    title: (id: string) => `${id} 좌석 수정`,
    field: (id: string) => `${id} 좌석`,
    hint: '1 이상의 숫자로 적습니다.',
    error: '좌석은 1 이상의 숫자로 적어 주세요. 저장하지 않았습니다.',
    save: '저장',
    cancel: '취소',
    close: '닫기',
    remove: '이 회차 삭제',
    saved: (id: string, seats: number) => `${id}의 좌석을 ${seats}(으)로 저장했습니다.`,
    removed: (id: string) => `${id} 회차를 삭제했습니다.`,
    observed: '페이지가 읽은 DOM과 상태',
    host: 'Portal host',
    ready: '준비됨',
    notReady: '아직 없음',
    parent: 'dialog의 DOM 부모가 Portal host인지',
    contained: '목록 영역(React 부모)이 DOM에서 dialog를 포함하는지',
    count: '문서에 있는 이 예제의 dialog 수',
    state: 'dialog의 open / :modal',
    saves: '저장 실행 횟수',
    bubbled: '목록 영역까지 올라온 React submit 횟수',
    reason: '마지막으로 닫힌 이유',
    reasons: {
      none: '아직 없음',
      saved: '저장',
      cancel: '취소 버튼',
      close: '닫기 버튼',
      deleted: '삭제',
      escape: 'Escape',
    },
    returned: '초점 복귀',
    returns: {
      none: '아직 없음',
      auto: '브라우저가 호출한 버튼으로 되돌림',
      manual: '페이지가 호출한 버튼으로 되돌림',
      neighbor: '호출한 버튼이 사라져 이웃 회차의 버튼으로 옮김',
      add: '회차가 없어 “회차 추가” 버튼으로 옮김',
    },
    yes: '예',
    no: '아니요',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Open the window with “Edit S17” and close it by Escape, Cancel, Close, and Save in turn, watching where focus returns. Then use “Delete this session” to see where focus goes when the button that opened it is gone. The sessions are fictional and nothing is sent.',
    list: 'Sessions (teaching example)',
    row: (row: Row) => `${row.id} · ${row.seats} seats`,
    edit: (id: string) => `Edit ${id}`,
    empty: 'There are no sessions. You can make one again with “Add a session”.',
    add: 'Add a session',
    reset: 'Back to start',
    title: (id: string) => `Edit ${id} seats`,
    field: (id: string) => `${id} seats`,
    hint: 'Write a number of 1 or more.',
    error: 'Write the seats as a number of 1 or more. Nothing was saved.',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    remove: 'Delete this session',
    saved: (id: string, seats: number) => `Saved ${id} as ${seats} seats.`,
    removed: (id: string) => `Session ${id} was deleted.`,
    observed: 'DOM and state the page read',
    host: 'Portal host',
    ready: 'Ready',
    notReady: 'Not yet',
    parent: 'Whether the dialog’s DOM parent is the portal host',
    contained: 'Whether the list area (React parent) contains the dialog in the DOM',
    count: 'Dialogs of this example in the document',
    state: 'open / :modal of the dialog',
    saves: 'Times save ran',
    bubbled: 'React submit events that reached the list area',
    reason: 'Why it last closed',
    reasons: {
      none: 'None yet',
      saved: 'Save',
      cancel: 'Cancel button',
      close: 'Close button',
      deleted: 'Delete',
      escape: 'Escape',
    },
    returned: 'Focus return',
    returns: {
      none: 'None yet',
      auto: 'The browser returned it to the button that opened the window',
      manual: 'The page returned it to the button that opened the window',
      neighbor: 'That button is gone, so moved to a neighboring session’s button',
      add: 'No sessions left, so moved to the “Add a session” button',
    },
    yes: 'Yes',
    no: 'No',
    focus: 'document.activeElement',
  },
};

const reasons: Reason[] = ['saved', 'cancel', 'close', 'deleted'];

/** 16.4 실습. 목록 영역이 그린 dialog를 createPortal로 예제 끝의 host에 두고 showModal로 연다. */
export const PortalDialogDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [rows, setRows] = useState(initialRows);
  const [editing, setEditing] = useState<SessionId>('S17');
  const [draft, setDraft] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [saves, setSaves] = useState(0);
  const [bubbled, setBubbled] = useState(0);
  const [reason, setReason] = useState<Reason>('none');
  const [returned, setReturned] = useState<Returned>('none');
  const [status, setStatus] = useState('');
  const [reading, setReading] = useState<Reading | null>(null);
  const [active, refresh] = useActiveElement();
  /** Portal이 들어갈 자리. 화면에 붙은 뒤에야 값이 생기므로 서버에서 그린 첫 화면에는 dialog가 없다. */
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const invoker = useRef<HTMLElement | null>(null);
  const moveTo = useRef<SessionId | 'add' | null>(null);

  const missing = SESSION_IDS.filter((item) => !rows.some((row) => row.id === item));

  const read = useCallback(() => {
    const element = dialog.current;
    if (!element || !area.current) return setReading(null);
    setReading({
      parent: element.parentElement === host,
      contained: area.current.contains(element),
      count: element.ownerDocument.querySelectorAll('[data-portal-dialog]').length,
      ...readDialog(element),
    });
  }, [host]);

  useEffect(() => {
    const target = moveTo.current;
    moveTo.current = null;
    if (target) {
      const next =
        target === 'add'
          ? addButton.current
          : area.current?.querySelector<HTMLElement>(`[data-session="${target}"] button`);
      next?.focus();
    }
    read();
    refresh();
  }, [rows, read, refresh]);

  const open = (row: Row, button: HTMLElement) => {
    const element = dialog.current;
    if (!element || element.open) return;
    invoker.current = button;
    element.returnValue = '';
    setEditing(row.id);
    setDraft(String(row.seats));
    setInvalid(false);
    element.showModal();
    read();
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!isSeatCount(draft)) {
      setInvalid(true);
      field.current?.focus();
      return;
    }
    dialog.current?.close('saved');
  };

  /** 닫는 길은 모두 여기로 모인다. 저장 · 삭제 · 초점 복귀를 한 번씩만 한다. */
  const onClose = () => {
    const value = dialog.current?.returnValue as Reason;
    const why: Reason = reasons.includes(value) ? value : 'escape';
    setReason(why);
    if (why === 'saved') {
      const seats = Number(draft);
      setRows(rows.map((row) => (row.id === editing ? { ...row, seats } : row)));
      setSaves((n) => n + 1);
      setStatus(c.saved(editing, seats));
    }
    if (why === 'deleted') {
      const index = rows.findIndex((row) => row.id === editing);
      const neighbor = rows[index + 1] ?? rows[index - 1];
      moveTo.current = neighbor?.id ?? 'add';
      setReturned(neighbor ? 'neighbor' : 'add');
      setRows(rows.filter((row) => row.id !== editing));
      setStatus(c.removed(editing));
      return;
    }
    // 브라우저가 이미 호출한 버튼으로 되돌렸으면 다시 옮기지 않는다.
    const button = invoker.current;
    if (document.activeElement === button) setReturned('auto');
    else if (button?.isConnected) {
      button.focus();
      setReturned('manual');
    }
    read();
  };

  const add = () => {
    if (missing.length > 0) setRows([...rows, { id: missing[0], seats: 10 }]);
  };

  const reset = () => {
    setRows(initialRows);
    setSaves(0);
    setBubbled(0);
    setReason('none');
    setReturned('none');
    setStatus('');
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div
        ref={area}
        className="flex flex-col gap-md text-xsm"
        onSubmit={() => setBubbled((n) => n + 1)}
      >
        <ul aria-label={c.list} className="flex flex-col gap-sm">
          {rows.map((row) => (
            <li
              key={row.id}
              data-session={row.id}
              className="flex flex-wrap items-center gap-sm rounded-sm border border-stroke-light p-md"
            >
              <span className="min-w-0 flex-1 basis-[8rem] font-semiBold text-text-default">
                {c.row(row)}
              </span>
              <button
                type="button"
                className={cx(controlClass, buttonClass)}
                onClick={(event) => open(row, event.currentTarget)}
              >
                {c.edit(row.id)}
              </button>
            </li>
          ))}
        </ul>
        {rows.length === 0 && <p>{c.empty}</p>}
        <div className="flex flex-wrap gap-sm">
          <button
            ref={addButton}
            type="button"
            aria-disabled={missing.length === 0}
            className={cx(controlClass, buttonClass)}
            onClick={add}
          >
            {c.add}
          </button>
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reset}>
            {c.reset}
          </button>
        </div>
        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {status}
        </p>
        {host &&
          createPortal(
            <dialog
              ref={dialog}
              data-portal-dialog=""
              aria-labelledby={`${id}-title`}
              onClose={onClose}
              className={modalClass}
            >
              <form noValidate className="flex flex-col gap-md" onSubmit={save}>
                <h3 id={`${id}-title`} className={dialogTitleClass}>
                  {c.title(editing)}
                </h3>
                <div className="flex flex-col gap-xs">
                  <label htmlFor={`${id}-seats`}>{c.field(editing)}</label>
                  <input
                    ref={(element) => {
                      field.current = element;
                      autofocusRef(element);
                    }}
                    id={`${id}-seats`}
                    className={fieldClass}
                    inputMode="numeric"
                    autoComplete="off"
                    aria-invalid={invalid ? 'true' : undefined}
                    aria-describedby={invalid ? `${id}-hint ${id}-error` : `${id}-hint`}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <p id={`${id}-hint`} className="text-text-light">
                    {c.hint}
                  </p>
                  {invalid && (
                    <p id={`${id}-error`} className="font-semiBold text-text-error">
                      {c.error}
                    </p>
                  )}
                </div>
                <div className={dialogActionsClass}>
                  <button type="submit" className={cx(controlClass, buttonClass)}>
                    {c.save}
                  </button>
                  <button
                    type="button"
                    className={cx(controlClass, buttonClass)}
                    onClick={() => dialog.current?.close('cancel')}
                  >
                    {c.cancel}
                  </button>
                  <button
                    type="button"
                    className={cx(controlClass, buttonClass)}
                    onClick={() => dialog.current?.close('close')}
                  >
                    {c.close}
                  </button>
                  <button
                    type="button"
                    className={cx(controlClass, buttonClass)}
                    onClick={() => dialog.current?.close('deleted')}
                  >
                    {c.remove}
                  </button>
                </div>
              </form>
            </dialog>,
            host,
          )}
      </div>
      <div ref={setHost} data-portal-host="" />
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.host, host ? c.ready : c.notReady],
          [c.parent, reading ? (reading.parent ? c.yes : c.no) : ''],
          [c.contained, reading ? (reading.contained ? c.yes : c.no) : ''],
          [c.count, reading?.count ?? ''],
          [c.state, reading ? `${reading.open} / ${reading.modal}` : ''],
          [c.saves, saves],
          [c.bubbled, bubbled],
          [c.reason, c.reasons[reason]],
          [c.returned, c.returns[returned]],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
