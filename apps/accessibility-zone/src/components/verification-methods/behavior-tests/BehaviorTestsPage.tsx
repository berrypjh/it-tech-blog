import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { LocateSection } from './sections/LocateSection';
import { PageHeader } from './sections/PageHeader';
import { PathSection } from './sections/PathSection';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    '대상은 역할과 이름으로 찾습니다. 이름이 없으면 찾는 단계에서 검사가 멈추고, 그것이 첫 번째 증거입니다.',
    '토글 버튼의 이름은 두 상태에서 같고, aria-pressed와 보이는 상태 문구가 함께 바뀝니다.',
    'Enter · Space · 클릭을 각각 구동하고, 한 번 누를 때마다 한 번만 바뀌는지 봅니다.',
    'Tab으로 실제로 도달하고 떠나는지 확인합니다. 강제로 초점을 주는 호출은 도달을 증명하지 않습니다.',
    'ARIA 스냅숏은 구조가 바뀌었는지 보는 보조 증거입니다. 초점, 발화, 과업 완료를 증명하지 않습니다.',
  ],
  en: [
    'Find the target by role and name. With no name the check stops at the finding step, and that is the first piece of evidence.',
    'A toggle button keeps the same name in both states, and aria-pressed and the visible state text change together.',
    'Drive Enter, Space, and click separately, and see that each press changes the state exactly once.',
    'Confirm that Tab really reaches and leaves the control. A call that forces focus does not prove reach.',
    'An ARIA snapshot is supporting evidence that the structure changed. It does not prove focus, speech, or task completion.',
  ],
};

const references: DocReference[] = [
  SOURCES.apgButton,
  SOURCES.locators,
  SOURCES.assertions,
  SOURCES.ariaSnapshots,
];

export const BehaviorTestsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <LocateSection locale={locale} />
      <PathSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="storybook-checks" />
    </DocLayout>
  );
};
