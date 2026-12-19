import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { ScopeSection } from './sections/ScopeSection';
import { StagesSection } from './sections/StagesSection';
import { VariantSection } from './sections/VariantSection';
import { getToc } from './toc';

const points = {
  ko: [
    '스토리는 컴포넌트의 한 변형을 고정합니다. 변형 하나의 통과는 그 args와 그 설정에서의 결과입니다.',
    '언어 · 테마 · 좁은 폭의 조합은 따로 열어야 검사됩니다. 스토리의 기본값과 앱의 기본값이 다를 수 있습니다.',
    '라우팅, 쿠키, 새로고침 뒤 유지는 실제 소비 화면에서만 확인됩니다. 스토리의 next/link는 대역입니다.',
    '수집되지 않은 파일과 제외된 스토리는 검사되지 않습니다. glob과 제외 조건, 규칙 범위를 기록에 적습니다.',
    '검사는 방문이 끝난 화면을 한 번 봅니다. play가 거쳐 간 중간 상태는 그 결과에 들어 있지 않습니다.',
  ],
  en: [
    'A story pins one variant of a component. A pass for one variant is a result for those args and those settings.',
    'Combinations of language, theme, and narrow width are checked only when opened separately. A story’s defaults can differ from the app’s defaults.',
    'Routing, cookies, and persistence after reload are confirmed only on the real consumer screen. next/link in a story is a stand-in.',
    'Files that are not collected and stories that are excluded are not checked. Write the glob, the exclusions, and the rule range in the record.',
    'The check looks once at the screen when the visit ends. Intermediate states that play passed through are not in that result.',
  ],
};

const references: DocReference[] = [
  SOURCES.storybookA11y,
  SOURCES.storybookInteraction,
  SOURCES.axeApi,
];

export const StorybookChecksPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <VariantSection locale={locale} />
      <StagesSection locale={locale} />
      <ScopeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="manual-checks" />
    </DocLayout>
  );
};
