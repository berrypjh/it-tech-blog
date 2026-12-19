'use client';

import { type FormEvent, useEffect, useId, useReducer, useRef } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { neighborAfterRemoval } from '@/components/keyboard/shared/optionList';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass, fieldClass } from '../../shared/sessions';
import { displayedOf, type Fault, initialState, type Notice, ownerOf, saveReducer } from '../model';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '좌석 수를 고쳐 저장하면 요청이 아래 “교육용 응답 제어”에 쌓입니다. 요청마다 성공과 실패를 직접 골라 응답 순서를 정하세요. 가상의 회차이고 실제 서버로는 아무것도 보내지 않습니다.',
    form: 'S17 좌석 저장 (교육 예시)',
    seats: 'S17 좌석 수',
    hint: '1 이상의 숫자로 적습니다. 저장해도 실제 서버로 보내지 않습니다.',
    memo: 'S17 메모 (저장하지 않음)',
    save: 'S17 좌석 저장',
    cancel: '기다리는 요청 취소',
    retry: (value: number) => `좌석 ${value} 다시 시도`,
    reset: '처음 상태로',
    waiting: (shown: number, confirmed: number) =>
      `표시 중: 좌석 ${shown} (저장 중 · 확정값 ${confirmed})`,
    settled: (confirmed: number) => `표시 중: 좌석 ${confirmed} (확정)`,
    fault: (fault: Fault, confirmed: number) =>
      fault.kind === 'invalid'
        ? '좌석은 1 이상의 숫자로 적어 주세요. 요청을 보내지 않았습니다.'
        : `좌석 ${fault.value} 저장에 실패했습니다. 확정값 ${confirmed}(으)로 되돌렸고, 적던 값은 그대로 두었습니다.`,
    notice: (notice: Notice) => {
      if (notice.kind === 'confirmed') return `좌석 ${notice.value}(으)로 확정했습니다.`;
      if (notice.kind === 'duplicate')
        return `좌석 ${notice.value} 요청을 이미 기다리는 중입니다. 새 요청을 보내지 않았습니다.`;
      if (notice.kind === 'unchanged')
        return `좌석 ${notice.value}은(는) 이미 확정된 값입니다. 요청을 보내지 않았습니다.`;
      return '기다리던 요청을 무효로 했습니다. 서버에 이미 도착한 저장이 철회되는 것은 아닙니다.';
    },
    panel: '교육용 응답 제어 (모의 서버)',
    panelNote: '실제 서버가 아닙니다. 요청마다 성공과 실패를 직접 고릅니다.',
    noRequests: '응답을 기다리는 요청이 없습니다.',
    request: (label: string, value: number, owned: boolean) =>
      `요청 ${label} · 좌석 ${value} · ${owned ? '화면이 기다리는 요청' : '무효가 된 요청'}`,
    succeed: (label: string) => `요청 ${label} 성공`,
    fail: (label: string) => `요청 ${label} 실패`,
    observed: '페이지가 읽은 상태와 DOM',
    session: '회차 ID',
    generation: '요청 세대 (보낸 요청 수)',
    confirmed: '확정값',
    displayed: '표시 중인 값',
    draft: '초안',
    faultRow: '오류',
    none: '없음',
    invalid: '잘못된 값',
    failed: (value: number) => `좌석 ${value} 저장 실패`,
    owner: '화면이 기다리는 요청',
    ownerValue: (label: string, value: number) => `요청 ${label} (좌석 ${value})`,
    last: '마지막 응답 처리',
    notYet: '아직 없음',
    outcome: (label: string, ok: boolean, applied: boolean) =>
      `요청 ${label} ${ok ? '성공' : '실패'}: ${applied ? '반영함' : '무시함 (무효가 된 요청)'}`,
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Change the seat count and save, and requests pile up in “Teaching response control” below. Choose success or failure for each request yourself to set the response order. The session is fictional and nothing is sent to a real server.',
    form: 'Save S17 seats (teaching example)',
    seats: 'S17 seat count',
    hint: 'Write a number of 1 or more. Saving sends nothing to a real server.',
    memo: 'S17 note (not saved)',
    save: 'Save S17 seats',
    cancel: 'Cancel the awaited request',
    retry: (value: number) => `Try ${value} seats again`,
    reset: 'Reset',
    waiting: (shown: number, confirmed: number) =>
      `Showing: ${shown} seats (saving · confirmed ${confirmed})`,
    settled: (confirmed: number) => `Showing: ${confirmed} seats (confirmed)`,
    fault: (fault: Fault, confirmed: number) =>
      fault.kind === 'invalid'
        ? 'Write the seats as a number of 1 or more. No request was sent.'
        : `Saving ${fault.value} seats failed. Went back to the confirmed ${confirmed} and left what you typed.`,
    notice: (notice: Notice) => {
      if (notice.kind === 'confirmed') return `Confirmed ${notice.value} seats.`;
      if (notice.kind === 'duplicate')
        return `A request for ${notice.value} seats is already awaited. No new request was sent.`;
      if (notice.kind === 'unchanged')
        return `${notice.value} seats is already the confirmed value. No request was sent.`;
      return 'The awaited request was invalidated. This does not undo a save that already reached the server.';
    },
    panel: 'Teaching response control (mock server)',
    panelNote: 'Not a real server. You choose success or failure for each request.',
    noRequests: 'No requests are waiting for a response.',
    request: (label: string, value: number, owned: boolean) =>
      `Request ${label} · ${value} seats · ${owned ? 'the request the screen awaits' : 'invalidated request'}`,
    succeed: (label: string) => `Request ${label} succeeds`,
    fail: (label: string) => `Request ${label} fails`,
    observed: 'State and DOM the page read',
    session: 'Session ID',
    generation: 'Request generation (requests sent)',
    confirmed: 'Confirmed value',
    displayed: 'Displayed value',
    draft: 'Draft',
    faultRow: 'Error',
    none: 'None',
    invalid: 'Invalid value',
    failed: (value: number) => `Saving ${value} seats failed`,
    owner: 'The request the screen awaits',
    ownerValue: (label: string, value: number) => `Request ${label} (${value} seats)`,
    last: 'Last response handled',
    notYet: 'None yet',
    outcome: (label: string, ok: boolean, applied: boolean) =>
      `Request ${label} ${ok ? 'succeeded' : 'failed'}: ${applied ? 'applied' : 'ignored (invalidated request)'}`,
    focus: 'document.activeElement',
  },
};

/**
 * 16.8 최종 과업. 확정값 · 표시 중인 값 · 초안 · 오류를 따로 두고, 응답은 사용자가 순서를 정한다.
 * 초점은 사용자가 누른 컨트롤이 사라질 때만 옮긴다: 응답 버튼은 이웃 요청이나 제어 영역으로, 재시도 · 취소는 좌석 입력으로.
 */
export const SeatSaveDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [state, dispatch] = useReducer(saveReducer, initialState);
  const [active, refresh] = useActiveElement();
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLElement>(null);
  const afterResponse = useRef<string | null>(null);

  const owner = ownerOf(state);
  const shown = displayedOf(state);

  useEffect(() => {
    const target = afterResponse.current;
    if (target === null) return;
    afterResponse.current = null;
    (
      panel.current?.querySelector<HTMLElement>(`[data-response="${target}"]`) ?? panel.current
    )?.focus();
    refresh();
  }, [state.last, refresh]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    dispatch({ type: 'submit' });
  };

  const respond = (label: string, ok: boolean, button: HTMLButtonElement) => {
    if (document.activeElement === button) {
      const neighbor = neighborAfterRemoval(
        state.pending.map((request) => request.label),
        label,
      );
      afterResponse.current = `${neighbor ?? ''}:${ok}`;
    }
    dispatch({ type: 'respond', label, ok });
  };

  const toField = (type: 'retry' | 'cancel') => {
    dispatch({ type });
    input.current?.focus();
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-lg text-xsm">
        <form aria-label={c.form} noValidate onSubmit={onSubmit} className="flex flex-col gap-sm">
          <label htmlFor={`${id}-seats`} className="font-semiBold text-text-default">
            {c.seats}
          </label>
          <input
            ref={input}
            id={`${id}-seats`}
            inputMode="numeric"
            autoComplete="off"
            value={state.draft}
            onChange={(event) => dispatch({ type: 'edit', draft: event.target.value })}
            aria-invalid={state.fault?.kind === 'invalid' ? true : undefined}
            aria-describedby={state.fault ? `${id}-hint ${id}-fault` : `${id}-hint`}
            className={cx(controlClass, fieldClass)}
          />
          <p id={`${id}-hint`} className="text-xxsm text-text-light">
            {c.hint}
          </p>
          <div role="alert">
            {state.fault && (
              <p id={`${id}-fault`} className="font-semiBold text-text-error">
                {c.fault(state.fault, state.confirmed)}
              </p>
            )}
          </div>
          <p className="font-semiBold text-text-default">
            {owner ? c.waiting(shown, state.confirmed) : c.settled(state.confirmed)}
          </p>
          <div className="flex flex-wrap gap-sm">
            <button type="submit" className={cx(controlClass, buttonClass)}>
              {c.save}
            </button>
            {state.fault?.kind === 'failed' && (
              <button
                type="button"
                onClick={() => toField('retry')}
                className={cx(controlClass, buttonClass)}
              >
                {c.retry(state.fault.value)}
              </button>
            )}
            {owner && (
              <button
                type="button"
                onClick={() => toField('cancel')}
                className={cx(controlClass, buttonClass)}
              >
                {c.cancel}
              </button>
            )}
            <button
              type="button"
              onClick={() => dispatch({ type: 'reset' })}
              className={cx(controlClass, buttonClass)}
            >
              {c.reset}
            </button>
          </div>
          <label htmlFor={`${id}-memo`} className="font-semiBold text-text-default">
            {c.memo}
          </label>
          <input id={`${id}-memo`} autoComplete="off" className={cx(controlClass, fieldClass)} />
          <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
            {state.notice && c.notice(state.notice)}
          </p>
        </form>
        <section
          ref={panel}
          tabIndex={-1}
          aria-label={c.panel}
          className="flex flex-col gap-sm rounded-sm border border-dashed border-stroke-light p-md"
        >
          <p className="font-semiBold text-text-default">{c.panel}</p>
          <p className="text-xxsm text-text-light">{c.panelNote}</p>
          {state.pending.length === 0 ? (
            <p>{c.noRequests}</p>
          ) : (
            <ul className="flex flex-col gap-sm">
              {state.pending.map((request) => (
                <li key={request.label} className="flex flex-wrap items-center gap-sm">
                  <span>{c.request(request.label, request.value, request === owner)}</span>
                  {[true, false].map((ok) => (
                    <button
                      key={String(ok)}
                      type="button"
                      data-response={`${request.label}:${ok}`}
                      onClick={(event) => respond(request.label, ok, event.currentTarget)}
                      className={cx(controlClass, buttonClass)}
                    >
                      {ok ? c.succeed(request.label) : c.fail(request.label)}
                    </button>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.session, 'S17'],
          [c.generation, state.generation],
          [c.confirmed, state.confirmed],
          [c.displayed, shown],
          [c.draft, state.draft],
          [
            c.faultRow,
            !state.fault
              ? c.none
              : state.fault.kind === 'invalid'
                ? c.invalid
                : c.failed(state.fault.value),
          ],
          [c.owner, owner ? c.ownerValue(owner.label, owner.value) : c.none],
          [
            c.last,
            state.last ? c.outcome(state.last.label, state.last.ok, state.last.applied) : c.notYet,
          ],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
