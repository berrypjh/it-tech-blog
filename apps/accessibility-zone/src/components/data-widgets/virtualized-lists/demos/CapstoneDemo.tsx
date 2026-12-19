'use client';

import { useId, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { DocTable, PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { TextField } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { type Session, sessions } from '../../shared/sessions';
import { HEADER, useSessionGrid } from '../../shared/useSessionGrid';

import { useGridRead } from './useGridRead';
import { WindowedGrid } from './WindowedGrid';

const WINDOW = 6;
const TARGET = 'S17';

const fields = ['seats', 'selection', 'active', 'focus', 'loading', 'remaining'] as const;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '“S1”(A)을 찾고 이어서 “S17”(B)을 찾은 뒤, 가상 서버에서 B에 먼저, A에 나중에 응답하세요. 결과에서 S17로 가서 선택을 확인하고, 좌석을 한 번은 취소하고 한 번은 15로 확정합니다. 좌석으로 정렬해 S17이 그린 범위 밖으로 나가게 한 뒤 다시 찾습니다. 끝으로 기록을 적고 풀이와 견줍니다. 가상의 자료이고 아무것도 보내거나 저장하지 않습니다.',
    searchLabel: '회차 찾기 (회차 ID나 행사장 이름)',
    search: '찾기',
    results: '찾은 회차',
    go: (id: string) => `${id}로 가기`,
    result: (s: Session) => `${s.id} · ${s.venue} · ${s.seats}석`,
    status: {
      idle: () => '',
      loading: (q: string) => `“${q}” 찾는 중`,
      done: (q: string, n: number) => (n ? `“${q}” ${n}건 찾음` : `“${q}”에 맞는 회차가 없습니다.`),
    },
    server: '가상 서버: 받은 검색',
    noRequests: '받은 검색이 없습니다.',
    respond: (id: number, q: string) => `#${id} “${q}” 성공 응답`,
    answered: '응답 보냄',
    waiting: '현재 요청',
    stale: '지난 요청',
    grid: '회차 격자 (최종 과업, 교육 예시)',
    observed: '페이지가 읽은 DOM과 상태',
    total: '전체 자료의 행 수 (상태)',
    rendered: '문서에 있는 자료 행의 수 (DOM)',
    indexes: 'aria-rowcount와 그린 행의 aria-rowindex',
    target: `${TARGET}의 좌석 (자료)`,
    targetInDom: `${TARGET} 행이 문서에 있는지`,
    selected: '선택한 회차 (상태)',
    active: '활성 셀의 회차 ID (상태)',
    current: '현재 검색 요청',
    ignored: '무시한 검색 응답',
    busy: '결과 영역의 aria-busy',
    focus: 'document.activeElement',
    header: '헤더 행',
    gone: '자료에 없음',
    yes: '예',
    no: '아니요',
    none: '없음',
    count: (n: number) => `${n}건`,
    record: '과업 기록',
    labels: {
      seats: 'S17의 좌석 (처음 · 취소 뒤 · 확정 뒤)',
      selection: '선택이 유지된 순간과 바뀐 순간',
      active: '활성 셀이 옮겨 간 곳',
      focus: '실제 포커스가 있던 요소',
      loading: '중간 로딩과 늦은 응답',
      remaining: '남은 보조기술 검사',
    },
    reveal: '풀이 보기 — 과업 기록',
    caption: '풀이 (교육 예시) — 과업 기록',
    head: ['칸', '기록'],
    model: {
      seats: '처음 12 → 첫 편집을 Escape로 취소한 뒤 12 → 두 번째 편집을 Enter로 확정한 뒤 15',
      selection:
        '“S17로 가기”를 누른 때부터 선택. 편집 · 정렬 · 창 이동 · 다시 찾기 동안 그대로. 행을 지우면 풀린다',
      active:
        'S17의 회차 칸 → 좌석 칸(편집) → 정렬 버튼으로 가면 헤더 행 → 다시 찾으면 S17의 회차 칸. 정렬 뒤 S17은 문서에 없었다',
      focus:
        '찾기 버튼 → 서버 버튼 → “S17로 가기” → S17의 회차 칸 → 편집기 → 좌석 칸 → 좌석 정렬 버튼 → “S17로 가기” → S17의 회차 칸',
      loading:
        'A(S1)의 늦은 응답은 무시되어 결과가 S17 한 건 그대로. 찾는 동안 결과 영역이 busy였다가 응답 뒤에 풀림',
      remaining:
        '창을 옮길 때 행 번호와 전체 개수가 어떻게 들리는지, 편집 확정과 정렬 뒤 위치가 전달되는지, 읽기 커서가 유지되는지',
    },
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Find “S1” (A), then “S17” (B), and in the simulated server respond to B first and A later. From the results go to S17 and confirm it is selected, then cancel one seat edit and confirm another as 15. Sort by seats so S17 leaves the rendered range, then find it again. Finally write the record and compare with the solution. The data is fictional and nothing is sent or stored.',
    searchLabel: 'Find a session (session ID or venue name)',
    search: 'Find',
    results: 'Sessions found',
    go: (id: string) => `Go to ${id}`,
    result: (s: Session) => `${s.id} · ${s.venue} · ${s.seats} seats`,
    status: {
      idle: () => '',
      loading: (q: string) => `Finding “${q}”`,
      done: (q: string, n: number) => (n ? `${n} found for “${q}”` : `No session matches “${q}”.`),
    },
    server: 'Simulated server: searches received',
    noRequests: 'No searches received.',
    respond: (id: number, q: string) => `#${id} “${q}” success response`,
    answered: 'Response sent',
    waiting: 'Current request',
    stale: 'Past request',
    grid: 'Session grid (final task, teaching example)',
    observed: 'DOM and state the page read',
    total: 'Rows in all the data (state)',
    rendered: 'Data rows in the document (DOM)',
    indexes: 'aria-rowcount and aria-rowindex of rendered rows',
    target: `Seats of ${TARGET} (data)`,
    targetInDom: `Whether the ${TARGET} row is in the document`,
    selected: 'Selected sessions (state)',
    active: 'Session ID of the active cell (state)',
    current: 'Current search request',
    ignored: 'Search responses ignored',
    busy: 'aria-busy of the results area',
    focus: 'document.activeElement',
    header: 'Header row',
    gone: 'Not in the data',
    yes: 'Yes',
    no: 'No',
    none: 'None',
    count: (n: number) => String(n),
    record: 'Task record',
    labels: {
      seats: 'Seats of S17 (at first, after cancel, after confirm)',
      selection: 'When selection was kept and when it changed',
      active: 'Where the active cell went',
      focus: 'Elements that actually had focus',
      loading: 'Loading in between and the late response',
      remaining: 'Remaining assistive technology checks',
    },
    reveal: 'Show the solution — task record',
    caption: 'Solution (teaching example) — task record',
    head: ['Field', 'Record'],
    model: {
      seats:
        '12 at first → 12 after canceling the first edit with Escape → 15 after confirming the second with Enter',
      selection:
        'Selected from pressing “Go to S17”. Unchanged through editing, sorting, moving the window, and finding again. Deleting the row releases it',
      active:
        'S17’s session cell → seats cell (editing) → the header row on going to the sort button → S17’s session cell after finding again. After sorting, S17 was not in the document',
      focus:
        'Find button → server button → “Go to S17” → S17’s session cell → editor → seats cell → seats sort button → “Go to S17” → S17’s session cell',
      loading:
        'The late A (S1) response is ignored, so the result stays the single S17. The results area was busy while finding and released after the response',
      remaining:
        'How row numbers and the total are spoken when the window moves, whether position is conveyed after confirming an edit and sorting, and whether the reading cursor is kept',
    },
  },
};

type Request = { id: number; query: string; answered: boolean };

const matches = (all: Session[], query: string) => {
  const wanted = query.trim().toLocaleLowerCase();
  return all.filter(
    (s) =>
      s.id.toLocaleLowerCase().includes(wanted) || s.venue.toLocaleLowerCase().includes(wanted),
  );
};

/**
 * 최종 과업의 통합 예제: 찾기(늦은 응답) → 선택 → 편집 → 정렬 → 창 밖 → 다시 찾기 → 기록.
 * 격자는 24행 가운데 6행만 그린다. 검색 결과는 현재 요청의 응답만 반영하고, 지금 자료에서 다시 읽는다.
 */
export const CapstoneDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const baseId = useId();
  const [initial] = useState(() => sessions(locale));
  const grid = useSessionGrid(initial, WINDOW);
  const [text, setText] = useState('');
  const [requests, setRequests] = useState<Request[]>([]);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [answer, setAnswer] = useState<{ query: string; ids: string[] } | null>(null);
  const [ignored, setIgnored] = useState(0);
  const [focus] = useActiveElement();
  const [box, read] = useGridRead([grid.ordered, grid.first, focus]);
  const pending = requests.find((r) => r.id === currentId);
  const found = answer ? grid.rows.filter((row) => answer.ids.includes(row.id)) : [];
  const target = grid.rows.find((row) => row.id === TARGET);
  const header = grid.active.rowId === HEADER;

  const search = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    const id = requests.length + 1;
    setRequests([...requests, { id, query: text.trim(), answered: false }]);
    setCurrentId(id);
    setAnswer(null);
  };

  const respond = (request: Request) => {
    if (request.answered) return;
    setRequests(requests.map((r) => (r.id === request.id ? { ...r, answered: true } : r)));
    if (request.id !== currentId) return setIgnored(ignored + 1);
    setCurrentId(null);
    setAnswer({ query: request.query, ids: matches(grid.rows, request.query).map((s) => s.id) });
  };

  /** 그 회차를 선택하고, 격자가 그 행을 그린 뒤에 회차 칸으로 초점을 옮긴다. */
  const go = (id: string) => {
    grid.select(id);
    grid.setFocusRequest({ rowId: id, col: 1 });
  };

  const reset = () => {
    setText('');
    setRequests([]);
    setCurrentId(null);
    setAnswer(null);
    setIgnored(0);
  };

  const status = pending
    ? c.status.loading(pending.query)
    : answer
      ? c.status.done(answer.query, found.length)
      : c.status.idle();

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <form onSubmit={search} className="flex flex-col gap-xs text-xsm">
        <label htmlFor={`${baseId}-search`}>{c.searchLabel}</label>
        <div className="flex flex-wrap gap-sm">
          <input
            id={`${baseId}-search`}
            type="search"
            autoComplete="off"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
          />
          <button className={controlClass}>{c.search}</button>
        </div>
      </form>
      <p role="status" className="text-xsm">
        {status}
      </p>
      <section aria-label={c.results} aria-busy={Boolean(pending)} className="text-xsm">
        <ul className="flex flex-col gap-xs">
          {found.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-sm">
              <span>{c.result(s)}</span>
              <button type="button" onClick={() => go(s.id)} className={controlClass}>
                {c.go(s.id)}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-label={c.server}
        className="flex flex-col gap-sm rounded-sm border border-dashed border-stroke-default p-md text-xsm"
      >
        <p className="font-semiBold text-text-default">{c.server}</p>
        {requests.length === 0 && <p>{c.noRequests}</p>}
        <ul className="flex flex-col gap-sm">
          {requests.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-sm">
              <span>{r.answered ? c.answered : r.id === currentId ? c.waiting : c.stale}</span>
              <button
                type="button"
                aria-disabled={r.answered ? true : undefined}
                onClick={() => respond(r)}
                className={controlClass}
              >
                {c.respond(r.id, r.query)}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div ref={box} className="flex flex-col gap-md">
        <WindowedGrid grid={grid} label={c.grid} onReset={reset} />
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.total, String(grid.ordered.length)],
          [c.rendered, String(read.rows)],
          [
            c.indexes,
            read.rows ? `${read.rowCount} · ${read.firstIndex}~${read.lastIndex}` : c.none,
          ],
          [c.target, target ? String(target.seats) : c.gone],
          [c.targetInDom, grid.visible.some((row) => row.id === TARGET) ? c.yes : c.no],
          [c.selected, grid.selected.join(', ') || c.none],
          [c.active, header ? c.header : grid.active.rowId],
          [c.current, currentId === null ? c.none : `#${currentId}`],
          [c.ignored, c.count(ignored)],
          [c.busy, <code key="b">{String(Boolean(pending))}</code>],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
      <fieldset className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md">
        <legend className="px-xs font-semiBold text-text-default">{c.record}</legend>
        <div className="grid gap-sm sm:grid-cols-2">
          {fields.map((field) => (
            <TextField key={field} label={`${c.record} — ${c.labels[field]}`} multiline rows={2} />
          ))}
        </div>
        <details className="rounded-sm border border-stroke-light p-md text-xsm">
          <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
          <DocTable
            caption={c.caption}
            head={c.head}
            rows={fields.map((field) => [c.labels[field], c.model[field]])}
          />
        </details>
      </fieldset>
    </PracticeFrame>
  );
};
