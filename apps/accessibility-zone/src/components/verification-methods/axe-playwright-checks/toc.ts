import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    api: 'repo-api',
    results: 'four-arrays',
    practice: 'state-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      api: '이 저장소의 API로 검사 주입하기',
      results: '결과의 네 배열 읽고 기록하기',
      practice: '상태마다 다시 검사하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      api: 'Injecting a check with this repository’s API',
      results: 'Reading and recording the four result arrays',
      practice: 'Checking again for each state',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
