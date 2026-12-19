import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '15장 · 2 / 5',
    title: '터치 목표 크기 · 간격 · 포인터 취소를 조건에 맞게 구현하기',
    lead: (
      <>
        화면에 보이는 아이콘의 크기와 손가락이 실제로 누르는 영역의 크기는 다를 수 있습니다. 그리고
        잘못 눌렀을 때 손을 떼기 전에 물릴 수 있어야 합니다. 이 페이지는{' '}
        <strong className="text-text-default">어디를 얼마나 크게, 언제 실행하는가</strong>를 기준의
        조건대로 나눠 판정합니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 2개',
    learnItems: [
      '아이콘과 실제로 눌리는 영역 구별하기',
      '24×24 CSS px 최소 크기와 다섯 예외를 따로 판정하기',
      '간격 예외를 지름 24 CSS px 원으로 확인하기',
      '뗄 때 실행하고 중지하거나 되돌릴 수 있게 만들기',
    ],
  },
  en: {
    eyebrow: 'Chapter 15 · 2 of 5',
    title: 'Implementing target size, spacing, and pointer cancellation to their conditions',
    lead: (
      <>
        The size of an icon on screen and the size of the area a finger actually presses can differ.
        And a wrong press should be something you can back out of before lifting. This page judges{' '}
        <strong className="text-text-default">where, how large, and when an action runs</strong> by
        the conditions of each criterion.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Telling an icon from the area that takes the press',
      'Judging the 24 by 24 CSS pixel minimum and its five exceptions one by one',
      'Checking the spacing exception with 24 CSS pixel circles',
      'Running on release, with a way to abort or undo',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
