import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { AxesSection } from './sections/AxesSection';
import { CasesSection } from './sections/CasesSection';
import { PageHeader } from './sections/PageHeader';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '기록은 실행 근거 · 과업 결과 · 차이의 세 축으로 나눕니다. 세 축은 서로 독립입니다.',
    '이름 · 역할 · 상태가 전해지고 과업이 끝났다면 말의 순서가 달라도 표현 차이입니다. 문구만으로 결함을 등록하지 않습니다.',
    'DOM이 맞아도 사용자가 혼자 찾고 고치지 못했다면 통과가 아닙니다. 도움을 받았다면 그렇게 적습니다.',
    '제보는 재현 미확인으로, 실행하지 않은 조건은 사유와 다음 시도를 적은 미실행으로 남깁니다. 미실행은 합격도 실패도 아닙니다.',
    '견주기 전에 출발 상태와 성공 기준을 맞추고, 원인은 가설로 적습니다. 여러 변수를 함께 바꾼 차이를 한 제품의 탓으로 적지 않습니다.',
  ],
  en: [
    'Split a record into three axes: the basis, the task outcome, and the difference. The three are independent.',
    'If name, role, and state come through and the task finishes, a different word order is a wording difference. Do not file a defect on wording alone.',
    'Even with a correct DOM, it is not a pass if the user could not find and fix it alone. If help was given, write so.',
    'Keep a report as not reproduced, and a condition that was not run as not run with a reason and a next attempt. Not run is neither a pass nor a failure.',
    'Match the starting state and success criteria before comparing, and write a cause as a hypothesis. Do not blame one product for a difference where several variables changed together.',
  ],
};

const references: DocReference[] = [SOURCES.involvingUsers];

export const EvidenceComparisonPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <AxesSection locale={locale} />
      <CasesSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="detection-coverage" />
    </DocLayout>
  );
};
