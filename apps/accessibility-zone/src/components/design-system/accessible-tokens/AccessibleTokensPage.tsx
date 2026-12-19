import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { CombosSection } from './sections/CombosSection';
import { CriteriaSection } from './sections/CriteriaSection';
import { PageHeader } from './sections/PageHeader';
import { TraceSection } from './sections/TraceSection';
import { getToc } from './toc';

const points = {
  ko: [
    '토큰 한 행은 의미 목적, 실제 토큰이나 전역 규칙, 소비 컴포넌트, 상태와 테마, 검사 방법을 담습니다.',
    '토큰 이름은 대비를 보장하지 않습니다. 대비는 실제로 놓인 배경과의 조합에서 잽니다.',
    '포커스 표시는 전역 규칙 하나입니다. 컴포넌트가 링을 따로 겹치지 않습니다.',
    '1.4.3 · 1.4.11 · 2.4.7 · 2.4.11 · 2.5.8은 AA이고, 2.4.13 · 2.5.5 · 2.3.3은 AAA입니다. 섞어 적지 않습니다.',
    '모션 줄이기 설정을 두는 것은 이 제품의 결정입니다. 어떤 기준을 충족했다는 말과 구분합니다.',
  ],
  en: [
    'One token row holds the semantic purpose, the real token or global rule, the consuming component, state and theme, and the check.',
    'A token name does not guarantee contrast. Contrast is measured in the combination with the background it actually sits on.',
    'Focus indication is one global rule. Components do not stack their own ring on top.',
    '1.4.3, 1.4.11, 2.4.7, 2.4.11, and 2.5.8 are AA; 2.4.13, 2.5.5, and 2.3.3 are AAA. Do not mix them.',
    'Offering a reduce-motion setting is a decision of this product. Keep it apart from a claim of meeting some criterion.',
  ],
};

const references: DocReference[] = [
  SOURCES.wcag22,
  SOURCES.contrast,
  SOURCES.nonTextContrast,
  SOURCES.focusNotObscured,
  SOURCES.focusAppearance,
  SOURCES.targetSize,
  SOURCES.animation,
];

export const AccessibleTokensPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TraceSection locale={locale} />
      <CriteriaSection locale={locale} />
      <CombosSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="component-api-defaults" />
    </DocLayout>
  );
};
