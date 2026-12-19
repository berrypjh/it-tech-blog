'use client';

import { useEffect, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { controlClass } from '@/components/widgets/shared/styles';

import { initialState, request, respond, type Row, type SessionId, swap } from '../model';

import { MuteControl } from './MuteControl';

const content = {
  ko: {
    practice: '실습',
    fictional:
      'S17과 S18은 가상의 회차입니다. 통신은 없고, 저장 요청의 응답은 아래 “모의 응답”의 버튼으로 직접 정합니다.',
    single: '개인 설정 (이 기기의 모든 알림)',
    singleNote: '아래 목록과 별도의 값입니다. 저장 없이 바로 바뀝니다.',
    singleLabel: '알림 음소거',
    list: '회차별 알림',
    label: (id: string) => `${id} 알림 음소거`,
    on: '음소거 적용',
    off: '음소거 해제',
    pending: (now: string) => `저장 중입니다. 확정된 상태는 ${now}입니다.`,
    error: (now: string) => `저장하지 못했습니다. ${now} 그대로입니다.`,
    retry: (id: string) => `${id} 저장 다시 시도`,
    mock: '모의 응답',
    none: '대기 중인 요청이 없습니다.',
    fail: (id: string) => `${id} 요청에 실패로 응답`,
    ok: (id: string) => `${id} 요청에 성공으로 응답`,
    requests: '보낸 요청 수 (예제 내부 카운터)',
    failed: (id: string) => `${id} 저장에 실패했습니다.`,
    saved: (id: string, now: string) => `${id} 저장을 마쳤습니다. ${now}.`,
    swap: '두 회차의 순서 바꾸기',
    reset: '처음 상태로',
    reveal: '풀이 보기',
  },
  en: {
    practice: 'Exercise',
    fictional:
      'S17 and S18 are fictional sessions. There is no network; you decide the response to a save request yourself with the buttons under “Mock response”.',
    single: 'Personal setting (all notifications on this device)',
    singleNote: 'A separate value from the list below. It changes at once without saving.',
    singleLabel: 'Mute notifications',
    list: 'Notifications by session',
    label: (id: string) => `Mute ${id} notifications`,
    on: 'muted',
    off: 'not muted',
    pending: (now: string) => `Saving. The confirmed state is ${now}.`,
    error: (now: string) => `Could not save. It stays ${now}.`,
    retry: (id: string) => `Retry saving ${id}`,
    mock: 'Mock response',
    none: 'No request is waiting.',
    fail: (id: string) => `Respond to the ${id} request with a failure`,
    ok: (id: string) => `Respond to the ${id} request with a success`,
    requests: 'Requests sent (the example’s internal counter)',
    failed: (id: string) => `Saving ${id} failed.`,
    saved: (id: string, now: string) => `Saving ${id} finished: ${now}.`,
    swap: 'Swap the order of the two sessions',
    reset: 'Reset',
    reveal: 'Show solution',
  },
};

const buttonClass = `${controlClass} min-h-[2.75rem]`;
const toggleId = (id: SessionId) => `mute-${id}`;

/**
 * 같은 토글을 단일 설정과 회차 목록 두 문맥에 둔다. 목록의 저장은 모의 응답으로만 끝난다.
 * 확정 상태는 성공할 때만 바뀌고, 한 항목의 대기 · 오류는 다른 항목의 이름 · 설명 · 상태를 건드리지 않는다.
 */
export const SessionMuteDemo = ({
  instructions,
  children,
}: {
  instructions: string;
  children: React.ReactNode;
}) => {
  const c = useLang(content);
  const [all, setAll] = useState(false);
  const [state, setState] = useState(initialState);
  const [notice, setNotice] = useState('');
  const [focusOn, setFocusOn] = useState<{ id: SessionId } | null>(null);
  const word = (muted: boolean) => (muted ? c.on : c.off);

  useEffect(() => {
    if (focusOn) document.getElementById(toggleId(focusOn.id))?.focus();
  }, [focusOn]);

  /** 누른 컨트롤이 곧 사라진다. 사용자의 초점이 그 위에 있었을 때만 같은 항목의 토글로 옮긴다. */
  const leave = (event: React.MouseEvent<HTMLButtonElement>, id: SessionId) => {
    if (event.currentTarget === document.activeElement) setFocusOn({ id });
  };

  const send = (id: SessionId) => {
    setState(request(state, id));
    setNotice('');
  };

  const answer = (row: Row, ok: boolean) => {
    setState(respond(state, row.id, ok));
    setNotice(ok ? c.saved(row.id, word(!row.muted)) : c.failed(row.id));
  };

  const describe = (row: Row) => {
    if (row.phase === 'pending') return c.pending(word(row.muted));
    if (row.phase === 'error') return c.error(word(row.muted));
    return word(row.muted);
  };

  const waiting = state.rows.filter((row) => row.phase === 'pending');

  return (
    <PracticeFrame label={c.practice} instructions={instructions}>
      <p className="text-xsm text-text-light">{c.fictional}</p>

      <fieldset className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm">
        <legend className="px-xs font-semiBold text-text-default">{c.single}</legend>
        <p className="text-xxsm text-text-light">{c.singleNote}</p>
        <MuteControl
          id="mute-all"
          label={c.singleLabel}
          pressed={all}
          onPressedChange={setAll}
          description={word(all)}
        />
      </fieldset>

      <fieldset className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm">
        <legend className="px-xs font-semiBold text-text-default">{c.list}</legend>
        <ul className="flex flex-col gap-sm">
          {state.rows.map((row) => (
            <li key={row.id} className="flex min-w-0 flex-wrap items-center gap-sm">
              <MuteControl
                id={toggleId(row.id)}
                label={c.label(row.id)}
                pressed={row.muted}
                onPressedChange={() => send(row.id)}
                unavailable={row.phase === 'pending'}
                description={describe(row)}
                invalid={row.phase === 'error'}
              />
              {row.phase === 'error' && (
                <button
                  type="button"
                  className={buttonClass}
                  onClick={(event) => {
                    leave(event, row.id);
                    send(row.id);
                  }}
                >
                  {c.retry(row.id)}
                </button>
              )}
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm">
        <legend className="px-xs font-semiBold text-text-default">{c.mock}</legend>
        {waiting.length === 0 && <p>{c.none}</p>}
        {waiting.map((row) => (
          <div key={row.id} className="flex flex-wrap gap-sm">
            <button
              type="button"
              className={buttonClass}
              onClick={(event) => {
                leave(event, row.id);
                answer(row, false);
              }}
            >
              {c.fail(row.id)}
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={(event) => {
                leave(event, row.id);
                answer(row, true);
              }}
            >
              {c.ok(row.id)}
            </button>
          </div>
        ))}
        <p id="mute-requests">
          {c.requests}: <code>{state.requests}</code>
        </p>
      </fieldset>

      <p role="status" className="text-xsm">
        {notice}
      </p>

      <div className="flex flex-wrap gap-sm">
        <button type="button" className={buttonClass} onClick={() => setState(swap(state))}>
          {c.swap}
        </button>
        <button
          type="button"
          className={buttonClass}
          onClick={() => {
            setState(initialState);
            setAll(false);
            setNotice('');
          }}
        >
          {c.reset}
        </button>
      </div>

      <details className="rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <div className="mt-sm flex flex-col gap-sm">{children}</div>
      </details>
    </PracticeFrame>
  );
};
