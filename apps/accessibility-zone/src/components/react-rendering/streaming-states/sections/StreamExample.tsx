import { Suspense } from 'react';
import Link from 'next/link';

import type { Locale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';

import { cx } from '@berrypjh/react-ui';

import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass } from '../../shared/sessions';
import { NoteField } from '../demos/NoteField';
import { loadSessions, type Scenario, SCENARIOS } from '../loadSessions';

import { ResultBody, RESULTS_ID, ResultStatus } from './SessionResults';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '장면 링크는 이 글의 실제 주소에 result 값을 붙여 서버에 다시 요청합니다. 가상의 회차이고, 지연은 “지연” 장면에서만 서버의 결과 조각 하나에 걸립니다.',
    nav: '서버 결과 장면 (교육 예시)',
    scenarios: { default: '기본', slow: '지연', empty: '결과 없음', error: '예상한 실패' },
    results: '회차 결과',
    loading: '회차를 불러오는 중입니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'The scene links add a result value to this page’s real address and ask the server again. The sessions are fictional, and the delay applies only in the “Delayed” scene, to one result piece on the server.',
    nav: 'Server result scenes (teaching example)',
    scenarios: {
      default: 'Default',
      slow: 'Delayed',
      empty: 'No results',
      error: 'Expected failure',
    },
    results: 'Session results',
    loading: 'Loading the sessions.',
  },
};

const hrefOf = (scenario: Scenario) =>
  scenario === 'default' ? '/streaming-states' : `/streaming-states?result=${scenario}`;

/**
 * 16.7 실습. 장면 링크 · 메모 입력 · 결과 영역의 틀은 경계 밖에 있어 바로 쓸 수 있고,
 * 늦을 수 있는 결과만 Suspense 경계 안의 비동기 서버 자식이 그린다. 결과는 여기서 기다리지 않고 약속째 넘긴다.
 */
export const StreamExample = ({ locale, scenario }: { locale: Locale; scenario: Scenario }) => {
  const c = content[locale];
  const result = loadSessions(scenario);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-md text-xsm">
        <nav aria-label={c.nav}>
          <ul className="flex flex-wrap gap-sm">
            {SCENARIOS.map((item) => (
              <li key={item}>
                <Link
                  href={hrefOf(item)}
                  scroll={false}
                  data-plain
                  aria-current={item === scenario ? 'true' : undefined}
                  className={cx(controlClass, buttonClass, 'aria-[current=true]:font-bold')}
                >
                  {c.scenarios[item]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <NoteField />
        <section
          id={RESULTS_ID}
          tabIndex={-1}
          aria-label={c.results}
          className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md"
        >
          <div role="status" className="font-semiBold text-text-default">
            <Suspense key={scenario} fallback={<p>{c.loading}</p>}>
              <ResultStatus result={result} locale={locale} />
            </Suspense>
          </div>
          <Suspense key={scenario} fallback={null}>
            <ResultBody result={result} locale={locale} />
          </Suspense>
        </section>
      </div>
    </PracticeFrame>
  );
};
