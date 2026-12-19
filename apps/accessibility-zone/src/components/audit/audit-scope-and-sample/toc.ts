import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    place: 'methodology-not-criteria',
    steps: 'five-steps',
    sample: 'sample-selection',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      place: 'WCAG-EM은 기준이 아니라 방법론',
      steps: '다섯 단계와 범위 정하기',
      sample: '표본 고르기: 10 → 11 → 14',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      place: 'WCAG-EM is a methodology, not criteria',
      steps: 'The five steps and setting scope',
      sample: 'Selecting the sample: 10 → 11 → 14',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
