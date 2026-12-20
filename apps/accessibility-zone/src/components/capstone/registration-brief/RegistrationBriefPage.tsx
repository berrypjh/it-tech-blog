import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { SOURCES } from '@/components/audit/shared/sources';
import { NextPage } from '@/components/shared/PageLink';

import { BriefSection } from './sections/BriefSection';
import { PageHeader } from './sections/PageHeader';
import { PlanSection } from './sections/PlanSection';
import { RecordsSection } from './sections/RecordsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '제보는 겪은 일이고 원인이 아닙니다. 기록을 열기 전에 무엇을 성공으로 볼지 먼저 적습니다.',
    '상황 기록에서는 한 일과 그때 보인 것만 고릅니다. 기록에 없는 것은 확인할 항목으로 옮깁니다.',
    '범위에는 포함하는 단계, 기준과 목표 수준, 예외와 그 사유, 환경과 그 근거를 적습니다.',
    '가설은 두 개를 적고, 각 가설을 버리게 할 관찰을 옆에 적습니다.',
    '확인하지 못한 환경과 조건은 “미실행”입니다.',
  ],
  en: [
    'A report is what someone went through, not a cause. Before opening the records, write what counts as success.',
    'From a situation record, pick only what was done and what was shown then. Move what is not in the record to the items to check.',
    'The scope holds the steps included, the reference and target level, exceptions with reasons, and environments with grounds.',
    'Write two hypotheses, and next to each the observation that would make you drop it.',
    'Environments and conditions not checked are “not run”.',
  ],
};

const references: DocReference[] = [SOURCES.wcag22, SOURCES.wcagEm];

export const RegistrationBriefPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <BriefSection locale={locale} />
      <RecordsSection locale={locale} />
      <PlanSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="registration-repair" />
    </DocLayout>
  );
};
