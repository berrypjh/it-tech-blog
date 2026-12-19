import Link from 'next/link';

import type { Locale } from '@it-tech-blog/preferences';

import type { SessionResult } from '../loadSessions';

/** 재시도와 기본 결과 링크의 목적지. 경계 밖에 남는 결과 영역을 해시로 가리킨다. */
export const RESULTS_ID = 'stream-results';
const DEFAULT_HREF = `/streaming-states#${RESULTS_ID}`;

const content = {
  ko: {
    loaded: (n: number) => `회차 ${n}개를 불러왔습니다.`,
    empty: '조건에 맞는 회차가 없습니다.',
    error: '회차를 불러오지 못했습니다. 교육용으로 만든 실패입니다.',
    row: (id: string, seats: number) => `${id} · 좌석 ${seats}`,
    showDefault: '기본 결과 보기',
    retry: '다시 시도',
  },
  en: {
    loaded: (n: number) => `Loaded ${n} sessions.`,
    empty: 'No sessions match.',
    error: 'Could not load the sessions. This failure is made for teaching.',
    row: (id: string, seats: number) => `${id} · ${seats} seats`,
    showDefault: 'Show the default result',
    retry: 'Try again',
  },
};

type Props = { result: Promise<SessionResult>; locale: Locale };

/** 경계 밖 상태 영역 안에서 바뀌는 한 문장. 결과가 정해질 때까지 기다린다. */
export const ResultStatus = async ({ result, locale }: Props) => {
  const c = content[locale];
  const value = await result;

  if (value.kind === 'ok') return <p>{c.loaded(value.sessions.length)}</p>;
  return <p>{value.kind === 'empty' ? c.empty : c.error}</p>;
};

/** 결과 본문. 빈 결과와 예상한 실패도 다음 행동으로 이어지는 화면으로 그린다. */
export const ResultBody = async ({ result, locale }: Props) => {
  const c = content[locale];
  const value = await result;

  if (value.kind === 'ok')
    return (
      <ul className="flex list-disc flex-col gap-xs pl-xl">
        {value.sessions.map((session) => (
          <li key={session.id}>{c.row(session.id, session.seats)}</li>
        ))}
      </ul>
    );

  return (
    <p>
      <Link href={DEFAULT_HREF}>{value.kind === 'empty' ? c.showDefault : c.retry}</Link>
    </p>
  );
};
