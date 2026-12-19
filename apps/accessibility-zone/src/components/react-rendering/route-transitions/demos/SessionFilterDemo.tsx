'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass, type SessionId } from '../../shared/sessions';

/** 주소의 time 값으로 받는 필터. 목록에 없는 값은 전체로 다루고 그 사실을 글로 알린다. */
const FILTERS = ['all', 'am', 'pm', 'evening'] as const;
type Filter = (typeof FILTERS)[number];
type Time = Exclude<Filter, 'all'>;

const PAGE = '/route-transitions';
const RESULTS_ID = 'session-results';

/** 가상의 회차. 저녁 회차는 일부러 두지 않아 결과 없음을 볼 수 있다. */
const sessions: { id: SessionId; time: Time }[] = [
  { id: 'S17', time: 'am' },
  { id: 'S18', time: 'pm' },
  { id: 'S19', time: 'pm' },
];

const hrefOf = (filter: Filter) => (filter === 'all' ? PAGE : `${PAGE}?time=${filter}`);

const content = {
  ko: {
    practice: '실습',
    instructions:
      '필터 링크를 눌러 주소의 쿼리가 바뀌는 동안 제목 · 초점 · 스크롤이 어떻게 되는지 보세요. “결과 목록으로 가기”는 같은 문서 안의 해시 이동입니다. 가상의 회차이고, 필터는 주소에만 담깁니다.',
    nav: '회차 시간대 필터 (교육 예시)',
    filters: { all: '전체', am: '오전', pm: '오후', evening: '저녁' },
    toResults: '결과 목록으로 가기',
    results: '필터 결과',
    titles: { S17: '접근성 워크숍', S18: '키보드 점검', S19: '화면 낭독기 실습' },
    times: { am: '오전', pm: '오후', evening: '저녁' },
    applied: (name: string, count: number) => `${name} 회차 ${count}개를 보여 줍니다.`,
    none: (name: string) => `${name} 회차가 없습니다.`,
    invalid: (value: string) =>
      `“${value}”은(는) 알 수 없는 필터입니다. 전체 회차 3개를 보여 줍니다.`,
    showAll: '전체 회차 보기',
    observed: '페이지가 읽은 DOM과 상태',
    query: '주소의 쿼리 (location.search)',
    noQuery: '(없음)',
    filter: '적용된 필터',
    count: '결과 수',
    title: 'document.title',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Press the filter links and watch what happens to the title, focus, and scroll while the query in the address changes. “Go to the results” is a hash move within the same document. The sessions are fictional, and the filter lives only in the address.',
    nav: 'Session time filter (teaching example)',
    filters: { all: 'All', am: 'Morning', pm: 'Afternoon', evening: 'Evening' },
    toResults: 'Go to the results',
    results: 'Filter results',
    titles: {
      S17: 'Accessibility workshop',
      S18: 'Keyboard check',
      S19: 'Screen reader practice',
    },
    times: { am: 'Morning', pm: 'Afternoon', evening: 'Evening' },
    applied: (name: string, count: number) => `${name}: showing ${count} of 3 sessions.`,
    none: (name: string) => `${name}: there are no sessions.`,
    invalid: (value: string) => `“${value}” is not a known filter. Showing all 3 sessions.`,
    showAll: 'Show all sessions',
    observed: 'DOM and state the page read',
    query: 'Query in the address (location.search)',
    noQuery: '(none)',
    filter: 'Applied filter',
    count: 'Number of results',
    title: 'document.title',
    focus: 'document.activeElement',
  },
};

/** 16.5 실습. 같은 문서 안에서 쿼리로 회차를 거른다. 눌린 링크의 초점은 그대로 두고, 적용 결과는 글로 한 번 알린다. */
export const SessionFilterDemo = () => {
  const c = useLang(content);
  const raw = useSearchParams().get('time');
  const filter: Filter = FILTERS.find((item) => item === raw) ?? 'all';
  const shown = sessions.filter((session) => filter === 'all' || session.time === filter);
  const [address, setAddress] = useState({ query: '', title: '' });
  const [active] = useActiveElement();

  useEffect(() => {
    setAddress({ query: window.location.search, title: document.title });
  }, [raw]);

  const message =
    raw !== null && raw !== filter
      ? c.invalid(raw.slice(0, 20))
      : shown.length === 0
        ? c.none(c.filters[filter])
        : c.applied(c.filters[filter], shown.length);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-md text-xsm">
        <nav aria-label={c.nav}>
          <ul className="flex flex-wrap gap-sm">
            {FILTERS.map((item) => (
              <li key={item}>
                <Link
                  href={hrefOf(item)}
                  scroll={false}
                  data-plain
                  aria-current={item === filter ? 'true' : undefined}
                  className={cx(controlClass, buttonClass, 'aria-[current=true]:font-bold')}
                >
                  {c.filters[item]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          <Link href={`#${RESULTS_ID}`}>{c.toResults}</Link>
        </p>
        <section
          id={RESULTS_ID}
          tabIndex={-1}
          aria-label={c.results}
          className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md"
        >
          <p role="status" className="font-semiBold text-text-default">
            {message}
          </p>
          {shown.length > 0 ? (
            <ul className="flex list-disc flex-col gap-xs pl-xl">
              {shown.map((session) => (
                <li key={session.id}>
                  {session.id} · {c.titles[session.id]} · {c.times[session.time]}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Link href={hrefOf('all')} scroll={false}>
                {c.showAll}
              </Link>
            </p>
          )}
        </section>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.query, address.query || c.noQuery],
          [c.filter, c.filters[filter]],
          [c.count, shown.length],
          [c.title, address.title],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
