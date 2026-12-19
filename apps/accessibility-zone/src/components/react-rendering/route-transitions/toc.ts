import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    judge: 'document-or-same',
    policy: 'title-announce-focus',
    practice: 'filter-practice',
    back: 'back-forward',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      judge: '문서가 바뀌는가, 같은 문서인가',
      policy: '기준이 요구하는 것과 앱이 고르는 것',
      practice: '쿼리와 해시로 회차 거르기',
      back: '뒤로 가기 전에 적어 둘 것',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      judge: 'A new document, or the same document',
      policy: 'What the criteria require and what the app chooses',
      practice: 'Filtering sessions by query and hash',
      back: 'What to note before going back',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
