import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ChecklistSection } from './sections/ChecklistSection';
import { PageHeader } from './sections/PageHeader';
import { RecordSection } from './sections/RecordSection';
import { ZoomSection } from './sections/ZoomSection';
import { getToc } from './toc';

const points = {
  ko: [
    '글자를 200%로 키우는 것과 400% 확대로 폭이 320 CSS 픽셀이 되는 것은 다른 점검입니다.',
    '창만 좁히면 폭은 같아도 높이가 남습니다. 확대는 높이도 함께 줄여 고정 영역이 내용을 더 가립니다.',
    '표나 지도처럼 두 방향 배치가 필요한 콘텐츠는 리플로의 예외일 수 있습니다. 예외는 그 부분에만 적용합니다.',
    '대비, 강제 색, 모션, 터치는 실제 화면과 실제 기기에서 본 값으로 적습니다. 보지 않은 값은 만들지 않습니다.',
    '기록에는 시작 상태, 조작, 본 곳, 본 것을 적고, 하지 않은 점검은 사유와 함께 미실행으로 남깁니다.',
  ],
  en: [
    'Resizing text to 200% and zooming to 400% so the width becomes 320 CSS pixels are different checks.',
    'Shrinking only the window keeps the height even at the same width. Zoom also reduces the height, so fixed areas cover more of the content.',
    'Content that needs two-dimensional layout, such as tables or maps, can be an exception to reflow. The exception applies only to that part.',
    'Write contrast, forced colors, motion, and touch from values seen on a real screen and a real device. Do not make up values you did not see.',
    'In the record write the starting state, the action, where you looked, and what you saw, and leave a check you did not do as not run with a reason.',
  ],
};

const references: DocReference[] = [SOURCES.wcag22, SOURCES.reflow, SOURCES.selectingTools];

export const ManualChecksPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ZoomSection locale={locale} />
      <ChecklistSection locale={locale} />
      <RecordSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="evidence-management" />
    </DocLayout>
  );
};
