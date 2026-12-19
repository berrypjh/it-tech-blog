import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { LimitsSection } from './sections/LimitsSection';
import { MissingSection } from './sections/MissingSection';
import { PageHeader } from './sections/PageHeader';
import { RecordSection } from './sections/RecordSection';
import { getToc } from './toc';

const points = {
  ko: [
    '제보는 증상이고 재현 기록은 조건입니다. 목표, 입력 방식, 환경과 빌드, 시작 상태부터 채웁니다.',
    '기대한 결과와 실제 관찰을 따로 적고, 관찰마다 출처를 붙입니다.',
    '처음 실패한 단계를 찾습니다. 대상을 고르지 못한 것과 저장 뒤 처리가 실패한 것은 다른 문제입니다.',
    '재현을 너무 줄이면 문제가 사라집니다. 두 행이 있어야 생기는 문제는 두 행으로 재현합니다.',
    '재현 안 됨은 그 환경의 기록입니다. 제보를 기각하는 말이 아닙니다.',
  ],
  en: [
    'A report is a symptom and a reproduction record is a set of conditions. Fill in the goal, input method, environment and build, and starting state first.',
    'Write the expected result and the actual observation separately, and attach a source to each observation.',
    'Find the first step that failed. Not being able to pick the target and a failure after saving are different problems.',
    'Minimize too far and the problem disappears. A problem that needs two rows is reproduced with two rows.',
    '“Could not reproduce” is a record for that environment. It does not dismiss the report.',
  ],
};

const references: DocReference[] = [SOURCES.wcagEm, SOURCES.involvingUsers, SOURCES.wcag22];

export const ReportReproductionPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <MissingSection locale={locale} />
      <RecordSection locale={locale} />
      <LimitsSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="cause-layers" />
    </DocLayout>
  );
};
