import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 5 / 8',
    title: 'Grid의 셀 이동 · 편집 · 정렬 · 선택 구현하기',
    lead: (
      <>
        grid에서는 화살표가 셀을 옮기는 키이면서, 편집 중에는 글자 사이를 오가는 키이기도 합니다. 이
        페이지는 <strong className="text-text-default">이동하는 동안</strong>과{' '}
        <strong className="text-text-default">편집하는 동안</strong>을 나누고, 정렬하거나 지운
        뒤에도 같은 행을 따라가는 작은 편집 격자를 만듭니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'Tab 정지를 하나로 두고 활성 셀을 관리하기',
      'Enter · F2 · Escape로 편집에 들어가고 나오며 잘못된 값 고치기',
      '정렬 · 선택 · 삭제 뒤에도 고정 ID로 행 추적하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 5 of 8',
    title: 'Implementing cell movement, editing, sorting, and selection in a grid',
    lead: (
      <>
        In a grid the arrow keys move among cells, and during editing they also move among
        characters. This page separates <strong className="text-text-default">while moving</strong>{' '}
        from <strong className="text-text-default">while editing</strong>, and builds a small
        editable grid that follows the same row after sorting or deleting.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Keeping one Tab stop and managing the active cell',
      'Entering and leaving editing with Enter, F2, and Escape, and correcting an invalid value',
      'Tracking rows by fixed ID after sorting, selecting, and deleting',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
