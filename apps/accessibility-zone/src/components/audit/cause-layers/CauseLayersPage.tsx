import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FactsSection } from './sections/FactsSection';
import { LayersSection } from './sections/LayersSection';
import { NarrowSection } from './sections/NarrowSection';
import { PageHeader } from './sections/PageHeader';
import { getToc } from './toc';

const points = {
  ko: [
    '원인 후보는 HTML, CSS, ARIA, 포커스, 상태, 플랫폼 여섯 계층으로 나눠 봅니다.',
    '가설마다 관찰할 값과, 그 가설이 틀렸다면 보일 결과를 미리 적습니다.',
    '같은 빌드에서 한 번에 변수 하나만 바꾸고, 네이티브 대조군으로 줄여 갑니다.',
    '스크린샷만으로 의미를 판정하지 않고, 같은 이름만으로 플랫폼 문제라고 확정하지 않습니다.',
    '사실, 가설, 미확인을 다른 칸에 적습니다. 이름 확인, 키 실행, 저장 응답, 초점, 보조기술 관찰은 서로 다른 증거입니다.',
  ],
  en: [
    'Split cause candidates into six layers: HTML, CSS, ARIA, focus, state, and platform.',
    'For each hypothesis, write in advance the value to observe and the result that would appear if the hypothesis were wrong.',
    'On the same build, change one variable at a time and narrow down toward a native control.',
    'Do not judge meaning from a screenshot alone, and do not conclude a platform problem from identical names alone.',
    'Write facts, hypotheses, and unknowns in different cells. Name check, key activation, save response, focus, and assistive technology observation are different evidence.',
  ],
};

const references: DocReference[] = [SOURCES.aria12, SOURCES.htmlAria, SOURCES.apgReadMe];

export const CauseLayersPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <LayersSection locale={locale} />
      <NarrowSection locale={locale} />
      <FactsSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="audit-scope-and-sample" />
    </DocLayout>
  );
};
