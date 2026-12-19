import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 8 / 8',
    title: '가상화 · 무한 스크롤 · Feed에서 위치 · 개수 · 포커스 유지하기',
    lead: (
      <>
        행이 만 개인 표에서 문서에 있는 행은 스무 개뿐일 수 있습니다. 그때 “몇 번째 행인가”와 “모두
        몇 개인가”는 DOM을 세어서는 알 수 없고, 초점을 가진 행이 화면 밖으로 나가면 문서에서
        사라집니다. 이 페이지는{' '}
        <strong className="text-text-default">그린 것과 있는 것의 차이</strong>를 다루고, 최종
        과업으로 14장을 마칩니다.
      </>
    ),
    readingTime: '읽는 시간 약 18분',
    practices: '브라우저 실습 3개',
    learnItems: [
      '가상화 · 무한 로딩 · Feed를 서로 다른 문제로 나누기',
      '일부만 그린 격자에서 전체 개수 · 행 번호 · 초점 지키기',
      '더 보기와 Feed에서 개수 · 위치 · busy 상태 알리기',
      '최종 과업: 찾기 → 선택 → 편집 → 정렬 → 다시 찾기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 8 of 8',
    title: 'Keeping position, count, and focus in virtualization, infinite scroll, and feeds',
    lead: (
      <>
        In a table of ten thousand rows, the document may hold only twenty. Then “which row is this”
        and “how many are there” cannot be known by counting the DOM, and a focused row that leaves
        the screen disappears from the document. This page deals with{' '}
        <strong className="text-text-default">
          the gap between what is rendered and what exists
        </strong>
        , and closes chapter 14 with a final task.
      </>
    ),
    readingTime: 'About 18 min read',
    practices: '3 in-browser exercises',
    learnItems: [
      'Splitting virtualization, infinite loading, and feed into different problems',
      'Keeping the total count, row numbers, and focus in a partly rendered grid',
      'Telling count, position, and busy state for “load more” and a feed',
      'Final task: find → select → edit → sort → find again',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
