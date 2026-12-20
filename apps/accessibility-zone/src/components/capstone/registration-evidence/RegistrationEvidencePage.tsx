import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { KWCAG_SOURCE, SOURCES as AUDIT_SOURCES } from '@/components/audit/shared/sources';
import { NextPage } from '@/components/shared/PageLink';
import { SOURCES as CHECK_SOURCES } from '@/components/verification-methods/shared/sources';

import { ChecksSection } from './sections/ChecksSection';
import { ManualSection } from './sections/ManualSection';
import { PageHeader } from './sections/PageHeader';
import { RecordSection } from './sections/RecordSection';
import { ReportSection } from './sections/ReportSection';
import { getToc } from './toc';

const points = {
  ko: [
    '증거는 대상 · 코드 상태 · 데이터 · 환경 · 과정 · 결과 · 실행한 사람을 한 묶음으로 적은 기록입니다.',
    '내 수정본, 참조 화면, 교육용 자료의 기록은 서로 대신할 수 없습니다.',
    '규칙 검사는 이름과 속성을 보고, 행동 검사는 과업의 결과를 봅니다. 0건은 과업의 성공이 아닙니다.',
    '보조기술 기록은 조합마다 따로 두고, 실행하지 못한 조합은 미실행으로 남깁니다.',
    '미확인과 재검증 필요를 통과로 쓰지 않고, 한 과업의 결과를 서비스 전체의 적합성으로 쓰지 않습니다.',
  ],
  en: [
    'Evidence is a record that ties together the target, code state, data, environment, process, result, and who ran it.',
    'Records of my fix, the reference screen, and teaching material cannot stand in for each other.',
    'A rule check looks at names and attributes, and a behavior check looks at the result of the task. Zero is not the task succeeding.',
    'Keep assistive technology records separately per combination, and leave combinations you could not run as not run.',
    'Do not write not checked or needs re-verification as a pass, or the result of one task as conformance of the whole service.',
  ],
};

const references: DocReference[] = [
  AUDIT_SOURCES.wcag22,
  KWCAG_SOURCE,
  CHECK_SOURCES.playwrightA11y,
  CHECK_SOURCES.axePlaywright,
  CHECK_SOURCES.axeApi,
  AUDIT_SOURCES.involvingUsers,
];

export const RegistrationEvidencePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RecordSection locale={locale} />
      <ChecksSection locale={locale} />
      <ManualSection locale={locale} />
      <ReportSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="registration-change" />
    </DocLayout>
  );
};
