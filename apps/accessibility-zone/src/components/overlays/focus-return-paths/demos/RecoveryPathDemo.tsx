'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { neighborAfterRemoval } from '@/components/keyboard/shared/optionList';
import { describeElement, useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { autofocusRef } from '@/components/overlays/shared/autofocusRef';
import {
  dialogActionsClass,
  dialogTitleClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

type RowId = 'a' | 'b' | 'c';
type Row = { id: RowId; seats: string };
type Request = { id: number; rowId: RowId; seats: string; generation: number; answered: boolean };
type Reason = 'escape' | 'close' | 'cancel' | 'saved' | 'deleted' | 'lateSuccess' | 'lateFailure';
type Target = { edit: RowId } | 'deleteButton' | 'add' | 'unchanged';
type Entry = {
  layer: 'confirm' | 'edit' | 'server';
  reason: Reason;
  expected: Target;
  actual: string;
  arrived: boolean | null;
};

const initialRows: Row[] = [
  { id: 'a', seats: '2' },
  { id: 'b', seats: '1' },
  { id: 'c', seats: '3' },
];

/** 쓸 수 없는 상태를 색이 아니라 테두리 모양으로도 드러낸다. 초점은 그대로 받는다. */
const disabledClass = 'aria-disabled:border-dashed aria-disabled:text-text-light';

const domId = (base: string, target: 'add' | RowId) =>
  `${base}-${target === 'add' ? 'add' : `edit-${target}`}`;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '행의 “수정”을 열고 그 안에서 삭제 확인을 연 뒤, Escape를 한 번씩 눌러 초점이 어디로 가는지 보세요. 그다음 삭제와 저장도 해 봅니다. 신청 목록은 가상의 자료이고, “처음 상태로”로 언제든 되돌립니다.',
    list: '행사 신청 목록 (교육 예시)',
    names: { a: '김하늘', b: '이도윤', c: '박서연' },
    seats: (n: string) => `${n}명`,
    edit: (name: string) => `${name} 신청 수정`,
    empty: '신청이 없습니다.',
    add: '신청 추가',
    reset: '처음 상태로',
    editTitle: (name: string) => `신청 수정: ${name}`,
    field: '참가 인원',
    save: '저장',
    close: '닫기',
    remove: '이 신청 삭제',
    confirmTitle: '신청 삭제 확인',
    confirmText: (name: string) => `${name} 님의 신청을 삭제합니다.`,
    cancel: '취소',
    confirm: '삭제',
    layers: '열린 층',
    layerNames: ['없음', '수정 창', '수정 창 › 삭제 확인'],
    sent: '저장 요청을 보냈습니다. 가상 서버의 응답을 기다립니다.',
    duplicate: '이미 저장 중입니다. 새 요청을 만들지 않았습니다.',
    failed: '저장하지 못했습니다. 입력한 값은 그대로 있습니다. 다시 저장해 보세요.',
    invalid: '인원은 1 이상의 숫자로 적습니다. 요청을 보내지 않았습니다.',
    server: '가상 서버: 보낸 저장',
    noPending: '보낸 저장이 없습니다.',
    answered: '응답 보냄',
    request: (id: number, name: string, seats: string) => `#${id} ${name} · ${seats}명 저장`,
    succeed: (id: number) => `#${id} 성공 응답`,
    fail: (id: number) => `#${id} 실패 응답`,
    observed: '페이지가 읽은 DOM과 상태',
    rows: '목록의 행',
    pending: '대기 중인 저장',
    count: (n: number) => `${n}건`,
    lastLayer: '마지막으로 닫히거나 응답한 층',
    lastReason: '이유',
    expected: '예상 도착지',
    actual: '실제 document.activeElement',
    arrived: '예상한 요소에 실제로 도착했는지',
    focus: 'document.activeElement',
    history: '복귀 이력',
    noHistory: '아직 기록이 없습니다.',
    layerLabel: { confirm: '삭제 확인', edit: '수정 창', server: '가상 서버' },
    reasons: {
      escape: 'Escape',
      close: '닫기 버튼',
      cancel: '취소',
      saved: '저장 완료',
      deleted: '삭제 확인',
      lateSuccess: '이전 창의 늦은 성공',
      lateFailure: '이전 창의 늦은 실패',
    },
    targets: {
      deleteButton: '수정 창의 “이 신청 삭제” 버튼',
      add: '“신청 추가” 버튼',
      unchanged: '옮기지 않음. 열린 창도 그대로',
    },
    yes: '예',
    no: '아니요',
    notApplicable: '해당 없음',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Open “Edit” on a row, open the delete confirmation inside it, then press Escape once at a time and see where focus goes. Then try deleting and saving. The list is fictional, and “Back to start” restores it at any time.',
    list: 'Event applications (teaching example)',
    names: { a: 'Haneul Kim', b: 'Doyun Lee', c: 'Seoyeon Park' },
    seats: (n: string) => `${n} seats`,
    edit: (name: string) => `Edit ${name}’s application`,
    empty: 'There are no applications.',
    add: 'Add application',
    reset: 'Back to start',
    editTitle: (name: string) => `Edit application: ${name}`,
    field: 'Seats',
    save: 'Save',
    close: 'Close',
    remove: 'Delete this application',
    confirmTitle: 'Confirm deleting the application',
    confirmText: (name: string) => `This deletes ${name}’s application.`,
    cancel: 'Cancel',
    confirm: 'Delete',
    layers: 'Open layers',
    layerNames: ['None', 'Edit window', 'Edit window › Delete confirmation'],
    sent: 'The save request was sent. Waiting for the model server to respond.',
    duplicate: 'Already saving. No new request was made.',
    failed: 'Could not save. What you entered is still here. Try saving again.',
    invalid: 'Write the party size as a number of 1 or more. No request was sent.',
    server: 'Model server: saves sent',
    noPending: 'No saves have been sent.',
    answered: 'Answered',
    request: (id: number, name: string, seats: string) => `#${id} Save ${name} · ${seats} seats`,
    succeed: (id: number) => `#${id} respond with success`,
    fail: (id: number) => `#${id} respond with failure`,
    observed: 'DOM and state the page read',
    rows: 'Rows in the list',
    pending: 'Pending saves',
    count: (n: number) => `${n}`,
    lastLayer: 'Layer that closed or responded last',
    lastReason: 'Reason',
    expected: 'Expected destination',
    actual: 'Actual document.activeElement',
    arrived: 'Whether focus really arrived at the expected element',
    focus: 'document.activeElement',
    history: 'Return history',
    noHistory: 'Nothing recorded yet.',
    layerLabel: { confirm: 'Delete confirmation', edit: 'Edit window', server: 'Model server' },
    reasons: {
      escape: 'Escape',
      close: 'Close button',
      cancel: 'Cancel',
      saved: 'Save completed',
      deleted: 'Delete confirmed',
      lateSuccess: 'Late success from an earlier window',
      lateFailure: 'Late failure from an earlier window',
    },
    targets: {
      deleteButton: 'The “Delete this application” button in the edit window',
      add: 'The “Add application” button',
      unchanged: 'Not moved; the open window stays',
    },
    yes: 'Yes',
    no: 'No',
    notApplicable: 'Not applicable',
    none: 'None',
  },
};

/**
 * 최종 과업의 신청 목록. 수정 창(모달) 안에서 삭제 확인(모달)을 열고, 닫힌 이유마다 초점의 도착지를 정한다.
 * Escape는 페이지가 듣지 않는다. 브라우저가 맨 위 창 하나만 닫고 그 창을 연 요소로 초점을 돌려보낸다.
 * 삭제로 연 버튼이 사라지면 다음 행 → 이전 행 → 추가 버튼 순으로 보내고, 실제로 도착했는지 확인해 기록한다.
 * 저장 응답은 사람이 버튼으로 보낸다. 창을 열 때마다 세대를 올려, 이전 세대의 응답은 창과 초점을 건드리지 않는다.
 */
export const RecoveryPathDemo = () => {
  const c = useLang(content);
  const id = useId();
  const editDialog = useRef<HTMLDialogElement>(null);
  const confirmDialog = useRef<HTMLDialogElement>(null);
  const removeButton = useRef<HTMLButtonElement>(null);
  const escaped = useRef({ edit: false, confirm: false });
  const generation = useRef(0);
  const nextRequest = useRef(1);
  const [active, refresh] = useActiveElement();
  const [rows, setRows] = useState(initialRows);
  const [editing, setEditing] = useState<RowId>('a');
  const [draft, setDraft] = useState('');
  const [layers, setLayers] = useState(0);
  const [requests, setRequests] = useState<Request[]>([]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState<Entry[]>([]);
  const [arrival, setArrival] = useState<{ target: 'add' | RowId; tick: number } | null>(null);

  const record = (entry: Entry) => setHistory((previous) => [...previous, entry]);

  useEffect(() => {
    if (!arrival) return;
    const element = document.getElementById(domId(id, arrival.target));
    element?.focus();
    const entry: Entry = {
      layer: 'edit',
      reason: 'deleted',
      expected: arrival.target === 'add' ? 'add' : { edit: arrival.target },
      actual: describeElement(document.activeElement),
      arrived: element !== null && document.activeElement === element,
    };
    setHistory((previous) => [...previous, entry]);
    refresh();
  }, [arrival, id, refresh]);

  const openEdit = (row: Row) => {
    const dialog = editDialog.current;
    if (!dialog || dialog.open) return;
    generation.current += 1;
    escaped.current.edit = false;
    dialog.returnValue = '';
    setEditing(row.id);
    setDraft(row.seats);
    setNote('');
    setError('');
    setLayers(1);
    dialog.showModal();
  };

  const openConfirm = () => {
    const dialog = confirmDialog.current;
    if (!dialog || dialog.open) return;
    escaped.current.confirm = false;
    dialog.returnValue = '';
    setLayers(2);
    dialog.showModal();
  };

  const onConfirmClose = () => {
    setLayers(1);
    const value = confirmDialog.current?.returnValue;
    if (value === 'confirm') return editDialog.current?.close('deleted');
    record({
      layer: 'confirm',
      reason: escaped.current.confirm ? 'escape' : 'cancel',
      expected: 'deleteButton',
      actual: describeElement(document.activeElement),
      arrived: document.activeElement === removeButton.current,
    });
  };

  const onEditClose = () => {
    setLayers(0);
    const value = editDialog.current?.returnValue;
    if (value === 'deleted') {
      const neighbor = neighborAfterRemoval(
        rows.map((row) => row.id),
        editing,
      ) as RowId | null;
      setRows(rows.filter((row) => row.id !== editing));
      setArrival((previous) => ({ target: neighbor ?? 'add', tick: (previous?.tick ?? 0) + 1 }));
      return;
    }
    record({
      layer: 'edit',
      reason: value === 'saved' ? 'saved' : escaped.current.edit ? 'escape' : 'close',
      expected: { edit: editing },
      actual: describeElement(document.activeElement),
      arrived: document.activeElement === document.getElementById(domId(id, editing)),
    });
  };

  const save = () => {
    setError('');
    if (!/^[1-9]\d*$/.test(draft.trim())) return setError(c.invalid);
    if (
      requests.some((request) => request.generation === generation.current && !request.answered)
    ) {
      return setNote(c.duplicate);
    }
    const request = {
      id: nextRequest.current,
      rowId: editing,
      seats: draft.trim(),
      generation: generation.current,
      answered: false,
    };
    nextRequest.current += 1;
    setRequests([...requests, request]);
    setNote(c.sent);
  };

  const respond = (request: Request, success: boolean) => {
    if (request.answered) return;
    setRequests(
      requests.map((pending) =>
        pending.id === request.id ? { ...pending, answered: true } : pending,
      ),
    );
    if (success) {
      setRows(
        rows.map((row) => (row.id === request.rowId ? { ...row, seats: request.seats } : row)),
      );
    }
    const current = request.generation === generation.current && editDialog.current?.open === true;
    if (!current) {
      return record({
        layer: 'server',
        reason: success ? 'lateSuccess' : 'lateFailure',
        expected: 'unchanged',
        actual: describeElement(document.activeElement),
        arrived: null,
      });
    }
    setNote('');
    if (success) editDialog.current?.close('saved');
    else setError(c.failed);
  };

  const add = () => {
    const missing = initialRows.find((row) => !rows.some((kept) => kept.id === row.id));
    if (missing) setRows([...rows, missing]);
  };

  const reset = () => {
    setRows(initialRows);
    setRequests([]);
    setHistory([]);
    setNote('');
    setError('');
  };

  const targetText = (target: Target) =>
    typeof target === 'object' ? `“${c.edit(c.names[target.edit])}”` : c.targets[target];
  const verdict = (arrived: boolean | null) =>
    arrived === null ? c.notApplicable : arrived ? c.yes : c.no;
  const last = history.at(-1);
  const name = c.names[editing];

  const server = (
    <section aria-label={c.server} className="rounded-sm border border-stroke-light p-md text-xsm">
      <p className="mb-sm font-semiBold text-text-default">{c.server}</p>
      {requests.length === 0 ? (
        <p>{c.noPending}</p>
      ) : (
        <ul className="flex flex-col gap-sm">
          {requests.map((request) => (
            <li key={request.id} className="flex flex-wrap items-center gap-sm">
              <span>
                {c.request(request.id, c.names[request.rowId], request.seats)}
                {request.answered && ` · ${c.answered}`}
              </span>
              <button
                type="button"
                aria-disabled={request.answered}
                onClick={() => respond(request, true)}
                className={`${controlClass} ${disabledClass}`}
              >
                {c.succeed(request.id)}
              </button>
              <button
                type="button"
                aria-disabled={request.answered}
                onClick={() => respond(request, false)}
                className={`${controlClass} ${disabledClass}`}
              >
                {c.fail(request.id)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  const layerLine = (
    <p className="text-xxsm text-text-light">
      {c.layers}: {c.layerNames[layers]}
    </p>
  );

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <section aria-label={c.list} className="flex flex-col gap-sm text-xsm">
        <p className="font-semiBold text-text-default">{c.list}</p>
        {rows.length === 0 ? (
          <p>{c.empty}</p>
        ) : (
          <ul className="flex flex-col gap-sm">
            {rows.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-sm">
                <span>
                  {c.names[row.id]} · {c.seats(row.seats)}
                </span>
                <button
                  type="button"
                  id={domId(id, row.id)}
                  onClick={() => openEdit(row)}
                  className={controlClass}
                >
                  {c.edit(c.names[row.id])}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-sm">
          <button
            type="button"
            id={domId(id, 'add')}
            onClick={add}
            aria-disabled={rows.length === initialRows.length}
            className={`${controlClass} ${disabledClass}`}
          >
            {c.add}
          </button>
          <button type="button" onClick={reset} className={controlClass}>
            {c.reset}
          </button>
        </div>
      </section>

      <dialog
        ref={editDialog}
        aria-labelledby={`${id}-edit-title`}
        onCancel={() => {
          escaped.current.edit = true;
        }}
        onClose={onEditClose}
        className={modalClass}
      >
        <div className="flex flex-col gap-md">
          <h3 id={`${id}-edit-title`} className={dialogTitleClass}>
            {c.editTitle(name)}
          </h3>
          <label className="flex flex-col gap-xs">
            {c.field}
            <input
              ref={autofocusRef}
              inputMode="numeric"
              autoComplete="off"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
            />
          </label>
          <p role="status">{note}</p>
          <p role="alert" className="text-text-error">
            {error}
          </p>
          <div className={dialogActionsClass}>
            <button type="button" onClick={save} className={controlClass}>
              {c.save}
            </button>
            <button
              type="button"
              onClick={() => editDialog.current?.close('close')}
              className={controlClass}
            >
              {c.close}
            </button>
            <button type="button" ref={removeButton} onClick={openConfirm} className={controlClass}>
              {c.remove}
            </button>
          </div>
          {layerLine}
          {server}
        </div>
      </dialog>

      <dialog
        ref={confirmDialog}
        aria-labelledby={`${id}-confirm-title`}
        aria-describedby={`${id}-confirm-text`}
        onCancel={() => {
          escaped.current.confirm = true;
        }}
        onClose={onConfirmClose}
        className={modalClass}
      >
        <h3 id={`${id}-confirm-title`} className={dialogTitleClass}>
          {c.confirmTitle}
        </h3>
        <p id={`${id}-confirm-text`} className="mt-sm">
          {c.confirmText(name)}
        </p>
        <div className={dialogActionsClass}>
          <button
            type="button"
            ref={autofocusRef}
            onClick={() => confirmDialog.current?.close('cancel')}
            className={controlClass}
          >
            {c.cancel}
          </button>
          <button
            type="button"
            onClick={() => confirmDialog.current?.close('confirm')}
            className={controlClass}
          >
            {c.confirm}
          </button>
        </div>
        <div className="mt-md">{layerLine}</div>
      </dialog>

      {layers === 0 && server}

      <ObservedPanel
        title={c.observed}
        rows={[
          [c.rows, rows.map((row) => c.names[row.id]).join(', ') || c.none],
          [c.pending, c.count(requests.filter((request) => !request.answered).length)],
          [c.lastLayer, last ? c.layerLabel[last.layer] : c.none],
          [c.lastReason, last ? c.reasons[last.reason] : c.none],
          [c.expected, last ? targetText(last.expected) : c.none],
          [c.actual, last ? <code key="a">{last.actual}</code> : c.none],
          [c.arrived, last ? verdict(last.arrived) : c.none],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />

      <section aria-label={c.history} className="text-xsm">
        <p className="mb-sm font-semiBold text-text-default">{c.history}</p>
        {history.length === 0 ? (
          <p>{c.noHistory}</p>
        ) : (
          <ol className="flex list-decimal flex-col gap-xs pl-xl">
            {history.map((entry, index) => (
              <li key={index}>
                {c.layerLabel[entry.layer]} · {c.reasons[entry.reason]} →{' '}
                {targetText(entry.expected)} · <code>{entry.actual}</code> ·{' '}
                {verdict(entry.arrived)}
              </li>
            ))}
          </ol>
        )}
      </section>
    </PracticeFrame>
  );
};
