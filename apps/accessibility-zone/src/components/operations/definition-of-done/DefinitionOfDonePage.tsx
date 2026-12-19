import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { CasesSection } from './sections/CasesSection';
import { HandoverSection } from './sections/HandoverSection';
import { PageHeader } from './sections/PageHeader';
import { ScenariosSection } from './sections/ScenariosSection';
import { getToc } from './toc';

const points = {
  ko: [
    '인수표의 각 행에는 결정권자가 한 명입니다. 실행자와 검토자는 따로 적습니다.',
    '완료 조건은 다음 단계가 받아서 확인할 수 있는 근거로 씁니다.',
    '필수 경로가 막히고 우회가 없으면 출시를 멈춥니다. 검증된 임시 대안이 있으면 조건을 붙여 출시할 수 있습니다.',
    '조건부 처리에는 승인 역할, 남는 영향, 대안의 유효성, 만료일, 재검증 담당, 만료 후 조치가 모두 있어야 합니다.',
    '유예는 검사 실패를 지우지 않습니다. 기한이 지난 유예는 차단으로 돌아갑니다.',
  ],
  en: [
    'Each row of the handover table has one decision owner. Doers and reviewers are written separately.',
    'Write completion conditions as evidence the next stage can receive and check.',
    'If an essential path is blocked with no way around, stop the release. With a verified temporary alternative, release can go ahead with conditions.',
    'Conditional handling must have all of: approving role, remaining impact, validity of the alternative, expiry date, retest owner, and action after expiry.',
    'A deferral does not erase a failed check. A deferral past its deadline returns to blocking.',
  ],
};

const references: DocReference[] = [SOURCES.sustain, SOURCES.involvingUsers];

export const DefinitionOfDonePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <HandoverSection locale={locale} />
      <ScenariosSection locale={locale} />
      <CasesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="procurement-and-claims" />
    </DocLayout>
  );
};
