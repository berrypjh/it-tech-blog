import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { BoundarySection } from './sections/BoundarySection';
import { MomentsSection } from './sections/MomentsSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { RecordSection } from './sections/RecordSection';
import { toScenario } from './loadSessions';
import { getToc } from './toc';

export type ResultQuery = { result?: string | string[] };

const points = {
  ko: [
    '서버가 보낸 HTML, 클라이언트 컴포넌트의 hydration, 늦게 오는 서버 조각은 서로 다른 시점입니다. 화면이 보인다고 조작을 받는다고 가정하지 않고, 서버 컴포넌트를 hydrate한다고 쓰지 않습니다.',
    '제목 · 과업 안내 · 이동 경로 · 처음부터 쓸 입력 · 상태 영역의 틀은 경계 밖에 두고, 결과에 따라 달라지는 것만 경계 안에 둡니다. fallback에는 무엇을 기다리는지 한 문장으로 적습니다.',
    '빈 결과와 예상한 실패는 같은 자리에 글과 다음 행동(기본 결과, 다시 시도)으로 남깁니다. 사라지는 링크에 초점을 남기지 않도록 남아 있는 영역을 가리킵니다.',
    '서버와 첫 클라이언트 출력을 맞춥니다. 시각 · 난수 · 브라우저 전용 값을 그리는 중에 만들지 않고, 경고를 suppressHydrationWarning으로 덮지 않습니다.',
    '스트리밍은 운영 모드의 직접 요청으로 확인하고, 틀의 도착 · 결과의 도착 · DOM 교체 · 첫 조작 가능 시점을 따로 적습니다. 관측되지 않은 것은 미확인입니다.',
  ],
  en: [
    'The HTML the server sent, hydration of Client Components, and late server pieces are different moments. Do not assume input works because the screen is visible, and do not write that a Server Component is hydrated.',
    'Keep heading, task guidance, navigation, input usable from the start, and the status frame outside the boundary, and only what depends on the result inside. In the fallback, say in one sentence what is being waited for.',
    'Leave no results and an expected failure in the same place as text with a next action (default result, try again). Point at a region that stays so focus is not left on a link that disappears.',
    'Match the server and first client output. Do not create times, random numbers, or browser-only values while rendering, and do not cover warnings with suppressHydrationWarning.',
    'Check streaming with a direct request in production mode, and note separately the arrival of the frame, the arrival of the result, the DOM swap, and when input first worked. What was not observed is not checked.',
  ],
};

const references: DocReference[] = [
  SOURCES.suspense,
  SOURCES.hydrateRoot,
  SOURCES.nextServerClient,
  SOURCES.nextLinking,
  SOURCES.nextLoading,
  SOURCES.nextPageFile,
  SOURCES.nextMetadata,
];

export const StreamingStatesPage = async ({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<ResultQuery>;
}) => {
  const toc = getToc(locale);
  const scenario = toScenario((await searchParams).result);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <MomentsSection locale={locale} />
      <BoundarySection locale={locale} />
      <PracticeSection locale={locale} scenario={scenario} />
      <RecordSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="optimistic-recovery" />
    </DocLayout>
  );
};
