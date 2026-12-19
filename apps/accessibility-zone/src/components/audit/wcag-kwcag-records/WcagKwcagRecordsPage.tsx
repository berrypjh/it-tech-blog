import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { KWCAG_SOURCE, SOURCES } from '../shared/sources';

import { ContrastSection } from './sections/ContrastSection';
import { NamesSection } from './sections/NamesSection';
import { PageHeader } from './sections/PageHeader';
import { TermsSection } from './sections/TermsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '판정은 문서와 판본, 항목마다 한 행입니다. 한 문서의 판정을 다른 문서로 복사하지 않습니다.',
    '판정어는 충족, 미충족, 해당 없음, 미확인 네 가지로 두고 뜻을 보고서에 적습니다.',
    '미실행은 확인 행위의 상태입니다. 예외 근거가 있는 것, 제품팀이 유예한 것과 다릅니다.',
    '같은 4.0:1이 WCAG 1.4.3에서는 미충족이고, KWCAG 5.4.3에서는 확대 조건의 증거에 따라 세 가지로 갈립니다.',
    '확인하지 못한 증거가 있어도 이미 확보한 증거는 그대로 남습니다.',
  ],
  en: [
    'A verdict is one row per document, version, and item. Do not copy a verdict from one document to another.',
    'Keep four verdict words, met, not met, not applicable, and unknown, and write their meaning in the report.',
    'Not run is the state of a checking activity. It differs from having grounds for an exception and from a product team deferral.',
    'The same 4.0:1 is not met under WCAG 1.4.3, and under KWCAG 5.4.3 splits three ways by the evidence for the zoom condition.',
    'Evidence already secured stays even when other evidence could not be confirmed.',
  ],
};

const references: DocReference[] = [
  KWCAG_SOURCE,
  SOURCES.contrastMinimum,
  SOURCES.nameRoleValue,
  SOURCES.labelInName,
];

export const WcagKwcagRecordsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TermsSection locale={locale} />
      <ContrastSection locale={locale} />
      <NamesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="remediation-priority" />
    </DocLayout>
  );
};
