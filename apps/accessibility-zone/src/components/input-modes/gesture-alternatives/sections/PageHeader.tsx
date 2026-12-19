import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '15장 · 3 / 5',
    title: '드래그 · 경로 · 다중 포인터 제스처에 동등한 조작 제공하기',
    lead: (
      <>
        누른 채 끌고 가는 동작은 손을 계속 대고 있기 어려운 사람에게 막힌 길입니다. 두 손가락으로
        벌리거나 정해진 모양을 그리는 동작도 마찬가지입니다. 이 페이지는{' '}
        <strong className="text-text-default">한 번 누르는 것만으로 같은 결과에 닿는 길</strong>을
        만들고, 끌기가 중간에 끊겼을 때 원래대로 돌아오게 합니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '경로 · 다중 포인터 제스처와 드래그를 따로 판정하기',
      '핀치와 경로 그리기에 단일 포인터 대안 두기',
      '끄는 동안의 임시 위치와 확정된 순서 나누기',
      '끌기와 버튼이 같은 DOM 순서에 닿는지 확인하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 15 · 3 of 5',
    title: 'Providing equivalent operation for drag, path, and multipoint gestures',
    lead: (
      <>
        Pressing and dragging is a blocked path for people who cannot keep contact. So is spreading
        two fingers or drawing a set shape. This page builds{' '}
        <strong className="text-text-default">
          a path that reaches the same result with single presses
        </strong>
        , and makes a drag that breaks midway return to where it started.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Judging path and multipoint gestures and dragging separately',
      'Giving pinch and path drawing a single pointer alternative',
      'Separating the temporary position while dragging from the confirmed order',
      'Checking that dragging and a button reach the same DOM order',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
