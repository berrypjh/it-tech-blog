'use client';

import {
  type ComponentType,
  type RefObject,
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
} from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { autofocusRef } from '@/components/overlays/shared/autofocusRef';
import {
  dialogActionsClass,
  dialogTitleClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

import { type Copy, copy } from './booking-copy';
import {
  type Booking,
  type Filter,
  initialBooking,
  letter,
  type Method,
  type Notice,
  reduce,
  type SearchRequest,
  type SearchResponse,
  type SearchView,
  type SessionId,
  sessionsFor,
  TEACHING_CODE,
} from './booking-model';

export type PickerProps = {
  c: Copy;
  view: SearchView;
  selected: SessionId | null;
  onFilter: (filter: Filter) => void;
  onSelect: (id: SessionId) => void;
};
export type MethodProps = {
  c: Copy;
  method: Method;
  onChange: (method: Method) => void;
  error: boolean;
  /** 오류 요약의 링크가 가리키는 첫 선택지의 id. */
  firstId: string;
  errorId: string;
};

/** 참조 구현과 시작 코드가 채우는 세 자리. 나머지 뼈대는 이 파일이 맡는다. */
export type BookingParts = {
  /** 도착한 목록 응답을 화면에 반영할지 정한다. 반영하지 않으면 받은 view를 그대로 돌려준다. */
  applyResponse: (view: SearchView, response: SearchResponse) => SearchView;
  SessionPicker: ComponentType<PickerProps>;
  MethodStep: ComponentType<MethodProps>;
};

/** 쓸 수 없는 상태를 색이 아니라 테두리 모양으로도 드러낸다. 초점은 그대로 받는다. */
const waitingClass = 'aria-disabled:border-dashed aria-disabled:text-text-light';
const boxClass = 'flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm';
const titleClass = 'text-xsm font-semiBold text-text-default';
const rowClass = 'flex flex-wrap items-center gap-sm';

const noticeText = (c: Copy, notice: Notice | null) => {
  if (!notice) return '';
  if ('filter' in notice) {
    const filter = c.filters[notice.filter];
    return notice.key === 'found'
      ? c.notices.found(filter, notice.count)
      : c.notices[notice.key](filter);
  }
  return c.notices[notice.key];
};

const ConfirmDialog = ({
  dialog,
  title,
  body,
  keep,
  confirm,
  onConfirm,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  title: string;
  body: string;
  keep: string;
  confirm: string;
  onConfirm: () => void;
}) => {
  const id = useId();
  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      className={modalClass}
    >
      <h3 id={`${id}-title`} className={dialogTitleClass}>
        {title}
      </h3>
      <p id={`${id}-body`} className="mt-sm">
        {body}
      </p>
      <div className={dialogActionsClass}>
        <button
          type="button"
          ref={autofocusRef}
          className={controlClass}
          onClick={() => dialog.current?.close()}
        >
          {keep}
        </button>
        <button
          type="button"
          className={controlClass}
          onClick={() => {
            dialog.current?.close();
            onConfirm();
          }}
        >
          {confirm}
        </button>
      </div>
    </dialog>
  );
};

const AuthStep = ({ c, kept, onSignIn }: { c: Copy; kept: string; onSignIn: () => void }) => {
  const id = useId();
  const [code, setCode] = useState('');
  const [wrong, setWrong] = useState(false);
  return (
    <>
      <p>{c.keeps(kept)}</p>
      <form
        className="flex min-w-0 flex-col gap-sm"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (code.trim() === TEACHING_CODE) onSignIn();
          else setWrong(true);
        }}
      >
        <label htmlFor={`${id}-code`} className={titleClass}>
          {c.codeLabel}
        </label>
        <p id={`${id}-hint`}>{c.codeHint}</p>
        <input
          id={`${id}-code`}
          type="text"
          autoComplete="off"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          aria-invalid={wrong || undefined}
          aria-describedby={wrong ? `${id}-hint ${id}-error` : `${id}-hint`}
          className="min-h-[2.75rem] w-full max-w-xs rounded-sm border border-stroke-default bg-background-default px-md text-text-default"
        />
        {wrong && (
          <p id={`${id}-error`} className="font-semiBold text-text-error">
            {c.codeError}
          </p>
        )}
        <div className={rowClass}>
          <button type="submit" className={controlClass}>
            {c.codeButton}
          </button>
        </div>
      </form>
      <div className={boxClass}>
        <h4 className={titleClass}>{c.otherTitle}</h4>
        <p>{c.otherNote}</p>
        <div className={rowClass}>
          <button type="button" className={controlClass} onClick={onSignIn}>
            {c.otherButton}
          </button>
        </div>
      </div>
    </>
  );
};

const Controller = ({
  c,
  state,
  onRespond,
  onSubmitResponse,
}: {
  c: Copy;
  state: Booking;
  onRespond: (request: SearchRequest, ok: boolean) => void;
  onSubmitResponse: () => void;
}) => {
  const id = useId();
  return (
    <section aria-labelledby={`${id}-title`} className={boxClass}>
      <h3 id={`${id}-title`} className={titleClass}>
        {c.controller}
      </h3>
      <p>{c.controllerNote}</p>
      {state.requests.length === 0 ? (
        <p>{c.noRequests}</p>
      ) : (
        <ul className="flex flex-col gap-sm">
          {state.requests.map((request) => {
            const name = letter(request.id);
            const done = request.state !== 'pending';
            return (
              <li key={request.id} className="flex min-w-0 flex-col gap-xs">
                <span>
                  {c.request(name, c.filters[request.filter])}: {c.requestStates[request.state]}
                </span>
                <span className={rowClass}>
                  <button
                    type="button"
                    aria-disabled={done || undefined}
                    className={`${controlClass} ${waitingClass}`}
                    onClick={() => onRespond(request, true)}
                  >
                    {c.succeed(name)}
                  </button>
                  <button
                    type="button"
                    aria-disabled={done || undefined}
                    className={`${controlClass} ${waitingClass}`}
                    onClick={() => onRespond(request, false)}
                  >
                    {c.fail(name)}
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <p>{c.submitCount(state.submitCount)}</p>
      {state.submitting && (
        <div className={rowClass}>
          <span>{c.submitWaiting}</span>
          <button type="button" className={controlClass} onClick={onSubmitResponse}>
            {c.deliverSubmit}
          </button>
        </div>
      )}
    </section>
  );
};

/**
 * BK-23 한 과정의 뼈대. 소개 → 회차 → 교육용 확인 → 신청 방식 → 검토 · 제출 → 확인 · 취소를 한 컴포넌트 안의 단계로 잇는다.
 * 단계가 바뀌면 그 단계의 제목으로 초점을 옮기고, 상태 글은 한 곳(role="status")에만 쓴다.
 * 목록 응답과 제출 응답은 사람이 조절기의 버튼으로 전달한다. 목록 갱신은 초점을 옮기지 않는다.
 */
export const BookingFrame = ({ parts }: { parts: BookingParts }) => {
  const c = useLang(copy);
  const id = useId();
  const [state, dispatch] = useReducer(reduce, initialBooking);
  const heading = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const listTitle = useRef<HTMLHeadingElement>(null);
  const cancelDialog = useRef<HTMLDialogElement>(null);
  const resetDialog = useRef<HTMLDialogElement>(null);
  const shown = useRef({ step: state.step, confirmed: state.confirmed.length });
  const { SessionPicker, MethodStep } = parts;
  const { step, selected, method } = state;
  const selectedLabel = selected ? c.session[selected] : null;
  const methodLabel = method ? c.methods[method] : '';
  const firstId = `${id}-method-first`;

  useEffect(() => {
    const before = shown.current;
    shown.current = { step, confirmed: state.confirmed.length };
    // 연 버튼이 사라지는 취소 확정 뒤에는 남아 있는 목록 제목으로 간다.
    if (before.confirmed > 0 && state.confirmed.length === 0 && step === 'done') {
      listTitle.current?.focus();
    } else if (before.step !== step) {
      heading.current?.focus();
    }
  }, [step, state.confirmed.length]);

  useEffect(() => {
    if (state.methodError) summary.current?.focus();
  }, [state.methodError]);

  const respond = (request: SearchRequest, ok: boolean) => {
    if (request.state !== 'pending') return;
    const response: SearchResponse = {
      id: request.id,
      filter: request.filter,
      ok,
      list: ok ? sessionsFor(request.filter) : [],
    };
    dispatch({ type: 'responded', response, view: parts.applyResponse(state.view, response) });
  };

  const toReview = () => {
    dispatch({ type: 'toReview' });
    if (state.methodError) summary.current?.focus();
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.fictional}>
      <section aria-labelledby={`${id}-intro`} className={boxClass}>
        <h3 id={`${id}-intro`} className={titleClass}>
          {c.introTitle}
        </h3>
        <ul className="list-disc pl-lg">
          {c.intro.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`${id}-step`} className={boxClass}>
        <h3 id={`${id}-step`} ref={heading} tabIndex={-1} className={titleClass}>
          {c.steps[step]}
        </h3>

        {step === 'search' && (
          <>
            <SessionPicker
              c={c}
              view={state.view}
              selected={selected}
              onFilter={(filter: Filter) => dispatch({ type: 'filter', filter })}
              onSelect={(sessionId: SessionId) => dispatch({ type: 'select', id: sessionId })}
            />
            <p>{c.selected(selectedLabel)}</p>
            <div className={rowClass}>
              <button
                type="button"
                className={controlClass}
                onClick={() => dispatch({ type: 'next' })}
              >
                {c.next}
              </button>
            </div>
          </>
        )}

        {step === 'auth' && (
          <>
            <AuthStep
              c={c}
              kept={selectedLabel ?? ''}
              onSignIn={() => dispatch({ type: 'signIn' })}
            />
            <div className={rowClass}>
              <button
                type="button"
                className={controlClass}
                onClick={() => dispatch({ type: 'back' })}
              >
                {c.back}
              </button>
            </div>
          </>
        )}

        {step === 'method' && (
          <>
            {state.methodError && (
              <div
                ref={summary}
                tabIndex={-1}
                className="rounded-sm border-2 border-stroke-error p-md"
              >
                <h4 className={titleClass}>{c.summaryTitle}</h4>
                <ul className="list-disc pl-lg">
                  <li>
                    <a
                      href={`#${firstId}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(firstId)?.focus();
                      }}
                    >
                      {c.methodError}
                    </a>
                  </li>
                </ul>
              </div>
            )}
            <p>{c.selected(selectedLabel)}</p>
            <MethodStep
              c={c}
              method={method}
              onChange={(next: Method) => dispatch({ type: 'method', method: next })}
              error={state.methodError}
              firstId={firstId}
              errorId={`${id}-method-error`}
            />
            <div className={rowClass}>
              <button
                type="button"
                className={controlClass}
                onClick={() => dispatch({ type: 'back' })}
              >
                {c.back}
              </button>
              <button type="button" className={controlClass} onClick={toReview}>
                {c.toReview}
              </button>
            </div>
          </>
        )}

        {step === 'review' && (
          <>
            <table className="w-full text-left">
              <caption className="pb-xs text-left font-semiBold">{c.reviewCaption}</caption>
              <tbody>
                {[
                  [c.reviewRows.program, c.program],
                  [c.reviewRows.session, selectedLabel],
                  [c.reviewRows.method, methodLabel],
                  [c.reviewRows.applicant, c.applicant],
                ].map(([name, value]) => (
                  <tr key={name} className="border-t border-stroke-light">
                    <th scope="row" className="py-xs pr-md font-semiBold">
                      {name}
                    </th>
                    <td className="py-xs">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={rowClass}>
              <button
                type="button"
                aria-disabled={state.submitting || undefined}
                className={`${controlClass} ${waitingClass}`}
                onClick={() => {
                  if (!state.submitting) dispatch({ type: 'back' });
                }}
              >
                {c.edit}
              </button>
              <button
                type="button"
                aria-disabled={state.submitting || undefined}
                className={`${controlClass} ${waitingClass}`}
                onClick={() => dispatch({ type: 'submit' })}
              >
                {c.submit}
              </button>
            </div>
          </>
        )}

        {step === 'done' && (
          <>
            <h4 ref={listTitle} tabIndex={-1} className={titleClass}>
              {c.listTitle}
            </h4>
            {state.confirmed.length === 0 ? (
              <p>{c.noBooking}</p>
            ) : (
              <ul className="list-disc pl-lg">
                {state.confirmed.map((sessionId) => (
                  <li key={sessionId}>{c.confirmedItem(c.session[sessionId], methodLabel)}</li>
                ))}
              </ul>
            )}
            <p>
              {c.counts(
                state.confirmed.filter((sessionId) => sessionId === 'R18').length,
                state.confirmed.filter((sessionId) => sessionId === 'R17').length,
              )}
            </p>
            {state.confirmed.length > 0 && (
              <div className={rowClass}>
                <button
                  type="button"
                  className={controlClass}
                  onClick={() => cancelDialog.current?.showModal()}
                >
                  {c.cancel}
                </button>
              </div>
            )}
          </>
        )}

        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {noticeText(c, state.notice)}
        </p>
      </section>

      <Controller
        c={c}
        state={state}
        onRespond={respond}
        onSubmitResponse={() => dispatch({ type: 'submitResponse' })}
      />

      <div className={rowClass}>
        {state.signedIn && (step === 'method' || step === 'review') && !state.submitting && (
          <button
            type="button"
            className={controlClass}
            onClick={() => dispatch({ type: 'expire' })}
          >
            {c.expire}
          </button>
        )}
        <button
          type="button"
          className={controlClass}
          onClick={() => resetDialog.current?.showModal()}
        >
          {c.reset}
        </button>
      </div>

      <ConfirmDialog
        dialog={cancelDialog}
        title={c.cancelTitle}
        body={c.cancelBody(selectedLabel ?? '', methodLabel)}
        keep={c.keepBooking}
        confirm={c.confirmCancel}
        onConfirm={() => dispatch({ type: 'cancelBooking' })}
      />
      <ConfirmDialog
        dialog={resetDialog}
        title={c.resetTitle}
        body={c.resetBody}
        keep={c.keepProgress}
        confirm={c.confirmReset}
        onConfirm={() => dispatch({ type: 'reset' })}
      />
    </PracticeFrame>
  );
};
