import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { OutcomesSection } from './sections/OutcomesSection';
import { PageHeader } from './sections/PageHeader';
import { RuleSection } from './sections/RuleSection';
import { TaskSection } from './sections/TaskSection';
import { WaiversSection } from './sections/WaiversSection';
import { getToc } from './toc';

const points = {
  ko: [
    'ACT 규칙은 적용 대상과 기대를 정합니다. 한 규칙의 통과는 성공 기준 전체의 충족이 아니라 추가 검사가 필요하다는 뜻일 수 있습니다.',
    '결과는 통과 · 실패 · 해당 없음 · 판단 불가 · 미검사 다섯 가지입니다. 대상이 없는 것, 판단하지 못한 것, 돌리지 않은 것을 섞지 않습니다.',
    '도구의 결과 배열을 ACT 결과로 자동으로 바꿔 적지 않습니다. axe의 incomplete는 조사의 출발점입니다.',
    '규범의 예외와 팀의 한시적 유예는 다릅니다. 유예해도 원래 결과는 실패로 남습니다.',
    '수정 전후는 같은 시작 상태 · 행동 · 기대 · 환경으로 견주고, 수동과 보조기술 점검은 결과나 미실행 사유로 따로 적습니다.',
  ],
  en: [
    'An ACT rule defines its targets and expectations. A pass for one rule can mean further testing is needed, not that the whole success criterion is satisfied.',
    'There are five outcomes: passed, failed, inapplicable, cantTell, and untested. Do not mix no target, could not tell, and did not run.',
    'Do not automatically rewrite a tool’s result arrays as ACT outcomes. axe’s incomplete is a starting point for investigation.',
    'A normative exception and a team’s time-limited waiver are different. With a waiver the original result still stays failed.',
    'Compare before and after a fix with the same starting state, action, expectation, and environment, and write manual and assistive technology checks separately as a result or a reason for not running.',
  ],
};

const references: DocReference[] = [
  SOURCES.actFormat,
  SOURCES.actButtonName,
  SOURCES.selectingTools,
  SOURCES.axeApi,
  SOURCES.involvingUsers,
];

export const EvidenceManagementPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RuleSection locale={locale} />
      <OutcomesSection locale={locale} />
      <WaiversSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="accessibility-contracts" />
    </DocLayout>
  );
};
