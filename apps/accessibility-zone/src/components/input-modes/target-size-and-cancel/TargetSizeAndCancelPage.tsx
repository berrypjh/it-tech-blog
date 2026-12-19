import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';
import { understanding, wcag22 } from '@/components/shared/wcag';

import { INFORMATIVE, NORMATIVE } from '../shared/sources';

import { CancelSection } from './sections/CancelSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { SizeSection } from './sections/SizeSection';
import { SpacingSection } from './sections/SpacingSection';
import { getToc } from './toc';

const points = {
  ko: [
    '목표는 포인터 동작을 받아들이는 영역입니다. 아이콘의 크기가 아니라 실제로 눌리는 영역을 잽니다.',
    '2.5.8(AA)은 24×24 CSS px 최소 크기와 간격 · 동등한 대상 · 인라인 · 사용자 에이전트 · 필수 예외를 둡니다. 2.5.5(AAA)의 44×44나 플랫폼 권장값과 숫자를 섞지 않습니다.',
    '간격 예외는 작은 목표의 중심에 지름 24 CSS px 원을 놓아 다른 목표나 다른 작은 목표의 원과 교차하는지를 봅니다. 모든 목표에 여백을 두르는 규칙이 아닙니다.',
    '2.5.2(A)는 누를 때 실행하지 않기, 뗄 때 완료하며 중지 또는 실행 취소, 뗄 때 반전, 필수 가운데 하나를 요구합니다. 네이티브 버튼의 click 한 곳에서 실행하고 되돌리기를 둡니다.',
  ],
  en: [
    'A target is the region that accepts a pointer action. Measure the area that actually takes the press, not the icon.',
    '2.5.8 (AA) sets a 24 by 24 CSS pixel minimum with spacing, equivalent, inline, user agent, and essential exceptions. Do not mix its numbers with the 44 by 44 of 2.5.5 (AAA) or with platform recommendations.',
    'The spacing exception places a 24 CSS pixel circle on the center of an undersized target and looks at whether it intersects another target or another undersized target’s circle. It is not a rule to put margin around every target.',
    '2.5.2 (A) requires one of: no down-event, completion on the up-event with abort or undo, up reversal, or essential. Run in one click handler of a native button and offer undo.',
  ],
};

const references: DocReference[] = [
  {
    href: wcag22('target-size-minimum'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.8 Target Size (Minimum)'),
    note: NORMATIVE,
  },
  {
    href: wcag22('target-size-enhanced'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.5 Target Size (Enhanced)'),
    note: NORMATIVE,
  },
  {
    href: wcag22('pointer-cancellation'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.2 Pointer Cancellation'),
    note: NORMATIVE,
  },
  {
    href: understanding('target-size-minimum'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.8 Target Size (Minimum)'),
    note: INFORMATIVE,
  },
  {
    href: understanding('pointer-cancellation'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.2 Pointer Cancellation'),
    note: INFORMATIVE,
  },
  {
    href: 'https://www.w3.org/TR/2026/REC-pointerevents3-20260630/',
    source: same('W3C'),
    title: same('Pointer Events Level 3'),
    note: {
      ko: '이벤트 명세. W3C Recommendation 2026-06-30 판 (2026-12-19 확인)',
      en: 'The event specification; W3C Recommendation of 2026-06-30 (checked 2026-12-19)',
    },
  },
];

export const TargetSizeAndCancelPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <SizeSection locale={locale} />
      <SpacingSection locale={locale} />
      <CancelSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="gesture-alternatives" />
    </DocLayout>
  );
};
