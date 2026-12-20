import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { SOURCES as AUDIT_SOURCES } from '@/components/audit/shared/sources';

import { SOURCES } from '../shared/sources';

import { ChangeSection } from './sections/ChangeSection';
import { ContractSection } from './sections/ContractSection';
import { PageHeader } from './sections/PageHeader';
import { RegressionSection } from './sections/RegressionSection';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '계약은 입력 데이터, 이름과 역할, 키와 초점, 상태, 보존, 문구와 좁은 폭에서 지켜져야 할 것을 적은 것입니다.',
    '회귀 검사는 결함에서 실패하고, 수정에서 통과하고, 결함 하나를 다시 넣으면 그 검사만 실패하고, 복구하면 다시 통과해야 합니다.',
    '처음 보는 요청은 기존 기대를 먼저 적고, 바꾸기 전에 무엇이 부족한지 확인한 뒤에 바꿉니다.',
    '요청을 읽은 것과 그 요구를 구현해 검사로 확인한 것은 다릅니다.',
    '인계는 다른 사람이 기록만 보고 다시 재현하고 다시 검사할 수 있을 때 끝납니다. 미확인은 그대로 넘깁니다.',
  ],
  en: [
    'A contract writes down what must hold for input data, names and roles, keys and focus, states, keeping, and wording and narrow width.',
    'A regression check must fail on the defect, pass on the fix, fail alone when one defect is put back, and pass again after restoring.',
    'For a request you have not seen, write the existing expectations first, and change only after checking what is lacking before the change.',
    'Reading a request is different from implementing its requirement and confirming it with checks.',
    'A handover ends when someone else can reproduce and check again from the record alone. Not checked is handed over as it is.',
  ],
};

const references: DocReference[] = [
  AUDIT_SOURCES.wcag22,
  AUDIT_SOURCES.wcagEm,
  SOURCES.reactState,
  AUDIT_SOURCES.involvingUsers,
];

/** 과정의 마지막 페이지다. 다음 페이지 링크가 없다. */
export const RegistrationChangePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ContractSection locale={locale} />
      <RegressionSection locale={locale} />
      <ChangeSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
    </DocLayout>
  );
};
