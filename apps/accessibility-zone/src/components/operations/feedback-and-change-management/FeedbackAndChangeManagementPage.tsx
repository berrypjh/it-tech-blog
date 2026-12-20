import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ChangesSection } from './sections/ChangesSection';
import { HelpSection } from './sections/HelpSection';
import { PageHeader } from './sections/PageHeader';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    'WCAG 2.2의 3.2.6은 도움 수단이 여러 페이지에 반복될 때의 상대적 순서에 관한 기준입니다. 도움 수단을 만들라는 요구가 아닙니다.',
    '어디서 어떻게 연락하는지와, 담당자가 무엇으로 해결을 확인하는지는 다른 질문입니다.',
    '새 버전은 재검토 신호입니다. 재발이 관찰된 것과 구별해 적습니다.',
    '무응답과 재현 안 됨은 해결이 아닙니다. 종료에는 근거와 합의한 방법의 결과 공유가 있어야 합니다.',
    '다시 열 때는 기존 기록과 증거를 보존하고, 상태 · 담당 · 근거 · 다음 안내일을 이어 적습니다.',
  ],
  en: [
    'WCAG 2.2 3.2.6 is a criterion about the relative order of help mechanisms when they repeat across pages. It is not a requirement to create help mechanisms.',
    'Where and how to make contact, and what the owner uses to confirm a resolution, are different questions.',
    'A new version is a signal to review. Write it apart from an observed recurrence.',
    'No reply and could-not-reproduce are not resolutions. Closing needs grounds and sharing of the result by the agreed method.',
    'When reopening, keep the existing record and evidence, and continue writing state, owner, grounds, and next notice date.',
  ],
};

const references: DocReference[] = [
  SOURCES.consistentHelp,
  SOURCES.contacting,
  SOURCES.sustain,
  SOURCES.statements,
];

export const FeedbackAndChangeManagementPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <HelpSection locale={locale} />
      <ChangesSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="registration-brief" />
    </DocLayout>
  );
};
