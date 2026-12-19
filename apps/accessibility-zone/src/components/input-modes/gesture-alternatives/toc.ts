import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    criteria: 'gestures-and-dragging',
    alternatives: 'single-pointer-alternatives',
    drag: 'temporary-and-confirmed',
    practice: 'reorder-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      criteria: '제스처와 드래그는 다른 기준이다',
      alternatives: '단일 포인터로 같은 일 하기',
      drag: '끄는 동안의 임시 위치와 확정',
      practice: '끌기와 버튼으로 같은 순서 만들기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      criteria: 'Gestures and dragging are different criteria',
      alternatives: 'Doing the same with a single pointer',
      drag: 'The temporary position while dragging, and confirming',
      practice: 'Reaching the same order by dragging and by a button',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
