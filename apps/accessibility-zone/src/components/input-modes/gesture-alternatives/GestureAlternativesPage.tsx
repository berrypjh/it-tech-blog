import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';
import { understanding, wcag22 } from '@/components/shared/wcag';

import { INFORMATIVE, NORMATIVE } from '../shared/sources';

import { AlternativesSection } from './sections/AlternativesSection';
import { CriteriaSection } from './sections/CriteriaSection';
import { DragSection } from './sections/DragSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    '2.5.1(A)은 다중 포인터 · 경로 기반 제스처를, 2.5.7(AA)은 드래그를 다룹니다. 대상과 예외가 달라 따로 판정하고, 사용자 에이전트가 제공하는 스크롤은 대상이 아닙니다.',
    '대안은 포인터로 한 점을 누르는 조작입니다. 키보드 조작만으로는 단일 포인터 대안이 되지 않고, 쓸어 넘기기 같은 경로 동작으로 끌기를 대신하지도 않습니다.',
    '끄는 동안에는 임시 위치만 바꾸고 유효한 자리에 놓았을 때만 확정합니다. 목록 밖에서 놓기 · Escape · pointercancel · 캡처 손실은 원래 순서로 끝나고, 끝난 뒤의 늦은 이벤트는 무시합니다.',
    '끌기와 버튼은 같은 함수로 같은 DOM 순서에 닿아야 합니다. 스크롤을 막는 설정은 손잡이에만 걸고 화면 전체의 스크롤과 확대는 그대로 둡니다.',
  ],
  en: [
    '2.5.1 (A) covers multipoint and path-based gestures, and 2.5.7 (AA) covers dragging. Their scope and exceptions differ, so judge them separately; scrolling provided by the user agent is out of scope.',
    'An alternative is an operation that presses one point with a pointer. Keyboard operation alone is not a single pointer alternative, and a path movement such as swiping does not stand in for dragging.',
    'While dragging, change only the temporary position and confirm only on a valid drop. Releasing outside, Escape, pointercancel, and losing capture end with the original order, and late events after the end are ignored.',
    'Dragging and the button must reach the same DOM order through the same function. Put the scroll-blocking setting on the handle only and leave scrolling and zooming for the whole screen.',
  ],
};

const references: DocReference[] = [
  {
    href: wcag22('pointer-gestures'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.1 Pointer Gestures'),
    note: NORMATIVE,
  },
  {
    href: wcag22('dragging-movements'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.7 Dragging Movements'),
    note: NORMATIVE,
  },
  {
    href: understanding('pointer-gestures'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.1 Pointer Gestures'),
    note: INFORMATIVE,
  },
  {
    href: understanding('dragging-movements'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.7 Dragging Movements'),
    note: INFORMATIVE,
  },
  {
    href: 'https://www.w3.org/TR/2026/REC-pointerevents3-20260630/',
    source: same('W3C'),
    title: same('Pointer Events Level 3'),
    note: {
      ko: '포인터 캡처와 pointercancel의 명세. W3C Recommendation 2026-06-30 판 (2026-12-19 확인)',
      en: 'The specification of pointer capture and pointercancel; W3C Recommendation of 2026-06-30 (checked 2026-12-19)',
    },
  },
];

export const GestureAlternativesPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <CriteriaSection locale={locale} />
      <AlternativesSection locale={locale} />
      <DragSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="orientation-motion-keyboard" />
    </DocLayout>
  );
};
