import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { PlaceSection } from './sections/PlaceSection';
import { SampleSection } from './sections/SampleSection';
import { StepsSection } from './sections/StepsSection';
import { getToc } from './toc';

const points = {
  ko: [
    'WCAG-EM 2.0은 평가 방법론입니다. WCAG 2의 요구사항을 더하거나 바꾸지 않고, 인증 제도도 아닙니다.',
    '범위에는 대상과 빌드, 포함 · 제외와 사유, 목표 판본과 수준, 접근성 지원 기준선을 적습니다.',
    '전부 평가할 수 있으면 표본을 건너뜁니다. 표본은 구조화 표본에 그 10%의 무작위 표본을 더합니다.',
    '표본이 과정의 일부를 포함하면 그 과정 전체를 넣습니다. 범위 밖 단계가 있으면 그 과정을 통과로 적지 않습니다.',
    '무작위 표본에서 새 유형이나 새 발견이 나오면 3단계로 돌아갑니다. 표본의 수는 적합률이 아닙니다.',
  ],
  en: [
    'WCAG-EM 2.0 is an evaluation methodology. It neither adds to nor changes the requirements of WCAG 2, and it is not a certification scheme.',
    'The scope records the target and build, inclusions and exclusions with reasons, the target version and level, and the accessibility support baseline.',
    'If everything can be evaluated, skip sampling. A sample is the structured sample plus a random sample of 10% of it.',
    'If the sample includes part of a process, include the whole process. If a step is out of scope, do not record that process as passing.',
    'If the random sample shows a new type or new finding, go back to Step 3. The size of the sample is not a conformance rate.',
  ],
};

const references: DocReference[] = [SOURCES.wcagEm, SOURCES.wcag22];

export const AuditScopeAndSamplePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <PlaceSection locale={locale} />
      <StepsSection locale={locale} />
      <SampleSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="wcag-kwcag-records" />
    </DocLayout>
  );
};
