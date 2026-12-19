import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { AlternativeSection } from './sections/AlternativeSection';
import { ColumnsSection } from './sections/ColumnsSection';
import { FindingsSection } from './sections/FindingsSection';
import { PageHeader } from './sections/PageHeader';
import { getToc } from './toc';

const points = {
  ko: [
    '순서는 과업이 막히는지, 누가 얼마나 영향받는지, 얼마나 관찰됐는지, 어디까지 퍼져 있는지로 정합니다.',
    '빈도는 관찰 수와 시도 수로 적습니다. 빈도를 모른다는 것은 0이라는 뜻이 아닙니다.',
    '심각도, 조치 순서, 기준 수준, 수정 비용은 서로 다른 열입니다. 하나의 점수로 합치지 않습니다.',
    '대안은 같은 과업을 같은 조건으로 끝낼 수 있을 때에만 동등합니다. 대안이 사라지면 순서를 다시 정합니다.',
    '유예에는 승인자, 기한, 만료 시 조치를 적고, 실패 증거는 그대로 둡니다.',
  ],
  en: [
    'Order is set by whether the task is blocked, who is affected and how much, how often it was observed, and how far it spreads.',
    'Write frequency as observations over attempts. Not knowing the frequency does not mean zero.',
    'Severity, order of action, criterion level, and cost of the fix are different columns. Do not merge them into one score.',
    'An alternative is equivalent only when the same task can be finished under the same conditions. When the alternative disappears, set the order again.',
    'A deferral records the approver, the deadline, and the action on expiry, and the failure evidence stays.',
  ],
};

const references: DocReference[] = [SOURCES.wcagEm, SOURCES.nameRoleValue];

export const RemediationPriorityPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <FindingsSection locale={locale} />
      <ColumnsSection locale={locale} />
      <AlternativeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="retest-and-platform-reports" />
    </DocLayout>
  );
};
