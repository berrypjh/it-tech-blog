import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { PlatformSection } from './sections/PlatformSection';
import { RetestSection } from './sections/RetestSection';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '재검증은 처음 재현한 것과 같은 빌드 계열, 같은 환경, 같은 단계로 합니다. 조건이 바뀌면 예전 판정을 다시 쓰지 않습니다.',
    '본문에 쓴 기대, 미실행, 실제 관찰을 다른 칸에 적습니다.',
    '코드를 바꿨다는 것, 검사가 통과했다는 것, 사용자의 과업이 회복됐다는 것은 각각 다른 근거가 필요합니다.',
    '확인하지 못한 조합은 잔여 위험으로 적고 담당과 재검토 조건을 붙입니다.',
    '플랫폼 제보는 저작 오류, 설정, 지원 차이를 먼저 배제하고 최소 코드와 비교 결과를 붙여 씁니다. 제한된 표본으로 제품 전체의 적합성을 선언하지 않습니다.',
  ],
  en: [
    'Retest on the same build line, the same environment, and the same steps as the first reproduction. When conditions change, do not reuse the old verdict.',
    'Write the expectation in the text, not run, and actual observation in different cells.',
    'That the code changed, that a check passed, and that the user task recovered each need different evidence.',
    'Write unconfirmed combinations as residual risk, with an owner and a condition for review.',
    'For a platform report, first rule out authoring error, settings, and support differences, then attach minimal code and comparison results. Do not declare conformance of the whole product from a limited sample.',
  ],
};

const references: DocReference[] = [
  SOURCES.wcagEm,
  SOURCES.nameRoleValue,
  SOURCES.mozillaBugs,
  SOURCES.webkitBugs,
];

export const RetestAndPlatformReportsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RetestSection locale={locale} />
      <PlatformSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="participant-evaluation" />
    </DocLayout>
  );
};
