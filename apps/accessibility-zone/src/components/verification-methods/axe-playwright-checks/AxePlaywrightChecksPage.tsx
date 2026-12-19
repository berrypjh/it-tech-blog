import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ApiSection } from './sections/ApiSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { ResultsSection } from './sections/ResultsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '이 저장소는 axe-playwright의 injectAxe와 getAxeResults를 씁니다. 공식 Playwright 예제의 @axe-core/playwright와는 다른 API입니다.',
    'axe는 문서에 주입됩니다. 문서가 바뀌면 다시 주입하고, 이전 문서의 주입을 믿지 않습니다.',
    '결과는 violations · passes · incomplete · inapplicable 네 배열입니다. violations가 비었다는 것만으로 통과라고 적지 않습니다.',
    '검사는 그 순간의 상태만 봅니다. 상태가 바뀌는 UI는 보이는 결과를 기다린 뒤 상태마다 다시 검사합니다.',
    '기록에는 범위, 규칙, 엔진과 버전, 시점, 대상, 다음 사람이 확인할 것을 남깁니다.',
  ],
  en: [
    'This repository uses injectAxe and getAxeResults from axe-playwright. That API differs from @axe-core/playwright in the official Playwright example.',
    'axe is injected into a document. When the document changes, inject again and do not trust the injection from the previous document.',
    'Results come as four arrays: violations, passes, incomplete, and inapplicable. Do not write a pass only because violations is empty.',
    'A check sees only the state at that moment. For UI whose state changes, wait for the visible result and check again for each state.',
    'In the record keep the scope, rules, engine and version, time, target, and what the next person should confirm.',
  ],
};

const references: DocReference[] = [SOURCES.axePlaywright, SOURCES.axeApi, SOURCES.playwrightA11y];

export const AxePlaywrightChecksPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ApiSection locale={locale} />
      <ResultsSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="behavior-tests" />
    </DocLayout>
  );
};
