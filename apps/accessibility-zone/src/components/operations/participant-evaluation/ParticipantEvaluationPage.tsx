import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ObserveSection } from './sections/ObserveSection';
import { PageHeader } from './sections/PageHeader';
import { PlanSection } from './sections/PlanSection';
import { RolesSection } from './sections/RolesSection';
import { getToc } from './toc';

const points = {
  ko: [
    '사용자 참여는 과업의 장벽을 찾고, 기준별 평가는 항목의 충족을 보고, 조합 검증은 정한 환경에서의 동작을 봅니다. 서로 대신하지 못합니다.',
    '한 사람의 결과를 장애 집단 전체로 일반화하지 않습니다.',
    '과업은 목표만 제시합니다. 특정 키나 조작 방법을 지시하지 않습니다.',
    '동의는 목적, 보는 사람, 보관과 파기, 철회를 알린 뒤에 받고, 거절해도 참여할 대안을 둡니다.',
    '관찰은 가설 둘, 중립적인 후속 질문, 관찰할 수 있는 개선 조건, 다른 조건에서의 재확인으로 바꿉니다.',
  ],
  en: [
    'User involvement finds barriers in tasks, criteria evaluation looks at whether items are met, and combination testing looks at behavior in set environments. They do not stand in for each other.',
    'Do not generalize one person’s result to a whole group of disabled people.',
    'A task states only the goal. It does not instruct a particular key or way of operating.',
    'Take consent after telling the purpose, who sees it, storage and deletion, and withdrawal, and keep an alternative for taking part after a refusal.',
    'Turn an observation into two hypotheses, a neutral follow-up question, an observable improvement condition, and a recheck under another condition.',
  ],
};

const references: DocReference[] = [
  SOURCES.involvingUsers,
  SOURCES.govukSessions,
  SOURCES.govukConsent,
  SOURCES.govukPrivacy,
  SOURCES.dfeIncentives,
];

export const ParticipantEvaluationPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RolesSection locale={locale} />
      <PlanSection locale={locale} />
      <ObserveSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="definition-of-done" />
    </DocLayout>
  );
};
