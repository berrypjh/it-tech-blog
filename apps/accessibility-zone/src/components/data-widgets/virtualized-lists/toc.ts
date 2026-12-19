import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    kinds: 'three-different-things',
    virtual: 'rendering-window',
    feed: 'loading-more-and-feed',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      kinds: '가상화 · 무한 로딩 · Feed는 서로 다른 것이다',
      virtual: '일부만 그릴 때 전체 개수와 초점',
      feed: '더 받아 오기와 Feed',
      task: '최종 과업: 행사 회차를 찾아 좌석 수를 정정하고 다시 찾기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      kinds: 'Virtualization, infinite loading, and feed are different things',
      virtual: 'The total count and focus when rendering only part',
      feed: 'Loading more, and the feed',
      task: 'Final task: find an event session, correct its seats, and find it again',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
