import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { DimensionsSection } from './sections/DimensionsSection';
import { PageHeader } from './sections/PageHeader';
import { PredictSection } from './sections/PredictSection';
import { ReportSection } from './sections/ReportSection';
import { getToc } from './toc';

const points = {
  ko: [
    '검사 방법마다 묻는 질문이 다릅니다. 한 방법의 통과는 그 질문에 대한 답일 뿐입니다.',
    'DOM을 읽는지와 실제 브라우저에서 도는지는 서로 독립인 두 차원입니다.',
    '플러그인이 설치되어 있어도, 그 파일에 켜진 규칙만 검사합니다. 적용된 설정을 직접 확인합니다.',
    '이름 규칙은 이름이 없는 버튼을 찾지만, 눌러도 바뀌지 않는 버튼은 행동으로만 드러납니다.',
    '응답과 첫 제목만 보는 검사는 그 범위만 증명합니다. 놓치는 범위를 기록에 함께 적습니다.',
  ],
  en: [
    'Each method asks a different question. A pass from one method only answers that question.',
    'Whether a check reads the DOM and whether it runs in a real browser are two independent dimensions.',
    'Even with a plugin installed, only the rules enabled for that file are checked. Look at the applied configuration yourself.',
    'A name rule finds a button with no name, but a button that does not change when pressed shows only through behavior.',
    'A check that looks at the response and the first heading proves only that range. Write the missed range in the record too.',
  ],
};

const references: DocReference[] = [
  SOURCES.playwrightA11y,
  SOURCES.axeApi,
  SOURCES.locators,
  SOURCES.apgButton,
];

export const DetectionCoveragePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ReportSection locale={locale} />
      <DimensionsSection locale={locale} />
      <PredictSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="axe-playwright-checks" />
    </DocLayout>
  );
};
