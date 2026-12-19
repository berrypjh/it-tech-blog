import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';
import { understanding, wcag22 } from '@/components/shared/wcag';

import { INFORMATIVE, NORMATIVE } from '../shared/sources';

import { ManualSection } from './sections/ManualSection';
import { OrientationSection } from './sections/OrientationSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { ZoomSection } from './sections/ZoomSection';
import { getToc } from './toc';

const points = {
  ko: [
    '1.3.4(AA)는 보기와 조작을 한 방향으로 제한하지 않게 합니다. 예외는 그 방향이 필수일 때뿐이고, 방향에 따라 배치만 바꿉니다.',
    '2.5.4(A)는 움직임으로 조작하는 기능에 일반 컨트롤 대안을 두고 움직임에 반응하는 것을 끌 수 있게 합니다.',
    '확대를 막지 않습니다. 보이는 높이는 회전 · 확대 · 브라우저 UI로도 줄어들므로, 높이가 줄었다고 가상 키보드가 떴다고 단정하지 않고 읽을 수 없는 값은 미확인으로 적습니다.',
    '값 · 오류 · 완료 상태는 화면 크기와 무관한 상태로 둡니다. 초점은 제출해서 오류가 났을 때만 옮기고, 화면 크기가 바뀔 때는 옮기지 않습니다.',
    '실제 회전 · 가상 키보드 · 손가락 확대 · 흔들기는 기기에서 따로 확인하고, 기기와 브라우저의 이름 · 판과 함께 적습니다.',
  ],
  en: [
    '1.3.4 (AA) keeps view and operation from being restricted to one orientation. The only exception is when that orientation is essential; change only the layout by orientation.',
    '2.5.4 (A) gives motion-operated functionality an ordinary control alternative and lets responding to motion be turned off.',
    'Do not block zoom. The visible height also shrinks with rotation, zoom, and browser UI, so a smaller height does not prove a virtual keyboard is showing; record unreadable values as not checked.',
    'Keep values, errors, and completion in state independent of screen size. Move focus only when a submission produces an error, never when the screen size changes.',
    'Check real rotation, the virtual keyboard, pinch zoom, and shaking separately on a device, and record them with the device and browser names and versions.',
  ],
};

const references: DocReference[] = [
  {
    href: wcag22('orientation'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 1.3.4 Orientation'),
    note: NORMATIVE,
  },
  {
    href: wcag22('motion-actuation'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.4 Motion Actuation'),
    note: NORMATIVE,
  },
  {
    href: understanding('orientation'),
    source: same('W3C WAI'),
    title: same('Understanding SC 1.3.4 Orientation'),
    note: INFORMATIVE,
  },
  {
    href: understanding('motion-actuation'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.4 Motion Actuation'),
    note: INFORMATIVE,
  },
];

export const OrientationMotionKeyboardPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <OrientationSection locale={locale} />
      <ZoomSection locale={locale} />
      <PracticeSection locale={locale} />
      <ManualSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="input-switching" />
    </DocLayout>
  );
};
