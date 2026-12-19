import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    trace: 'token-trace',
    criteria: 'criteria-scope',
    combos: 'real-combinations',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      trace: '토큰을 목적에서 검사까지 추적하기',
      criteria: '기준의 범위와 등급 나누기',
      combos: '실제 조합에서 확인하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      trace: 'Tracing a token from purpose to check',
      criteria: 'Separating the scope and level of each criterion',
      combos: 'Confirming in real combinations',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
