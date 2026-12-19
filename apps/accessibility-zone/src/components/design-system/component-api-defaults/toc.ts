import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    api: 'api-shape',
    states: 'state-contract',
    practice: 'api-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      api: '잘못 쓰기 어려운 API 모양',
      states: '저장 대기 · 실패 · 재시도의 상태 계약',
      practice: '두 문맥에서 직접 재현하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      api: 'An API shape that is hard to misuse',
      states: 'A state contract for waiting, failure, and retry',
      practice: 'Reproducing it in two contexts',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
