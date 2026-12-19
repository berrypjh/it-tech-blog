import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { BackSection } from './sections/BackSection';
import { JudgeSection } from './sections/JudgeSection';
import { PageHeader } from './sections/PageHeader';
import { PolicySection } from './sections/PolicySection';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    '이동을 직접 방문, 다른 글, 같은 글의 쿼리, 앵커, 뒤로 · 앞으로로 나누고, 사용자가 읽는 대상이 바뀌는지로 새 문서인지 같은 문서인지 정합니다.',
    'WCAG는 제목 · 초점 순서 · 맥락 변화 · 상태 메시지의 결과를 요구합니다. 초점을 어디로 보낼지는 앱의 정책이므로 둘을 따로 적습니다.',
    '쿼리 필터는 실제 주소가 있는 링크로 만들고, 초점과 스크롤은 그대로 두고, 적용 결과를 보이는 글로 한 번 알립니다. 결과로 가는 길은 해시 링크로 따로 둡니다.',
    '모르는 값 · 결과 없음 · 초기화 · 빠른 변경에서도 쓸 수 있는 화면이 남게 하고, 되돌아와야 할 상태는 주소에 둡니다.',
    '뒤로 · 앞으로는 브라우저의 버튼으로 직접 확인합니다. 스크롤과 초점의 복원은 브라우저와 라우터에 달려 있어, 떠나기 전과 돌아온 뒤를 적어 견줍니다.',
  ],
  en: [
    'Split moves into direct visit, another page, a query on the same page, an anchor, and Back or Forward, and decide new document or same document by whether what the user reads changes.',
    'WCAG requires outcomes for title, focus order, change of context, and status messages. Where to send focus is the app’s policy, so write the two separately.',
    'Build a query filter from links with real addresses, leave focus and scroll alone, and tell the applied result once in visible text. Keep a separate hash link as the way to the results.',
    'Leave a usable screen for unknown values, no results, reset, and quick changes, and keep the state that must come back in the address.',
    'Check Back and Forward with the browser’s own buttons. Restoring scroll and focus depends on the browser and router, so note before leaving and after returning, and compare.',
  ],
};

const references: DocReference[] = [
  SOURCES.pageTitled,
  SOURCES.focusOrder,
  SOURCES.onInput,
  SOURCES.statusMessages,
  SOURCES.nextLink,
  SOURCES.nextLinking,
];

export const RouteTransitionsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <JudgeSection locale={locale} />
      <PolicySection locale={locale} />
      <PracticeSection locale={locale} />
      <BackSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="router-defaults" />
    </DocLayout>
  );
};
