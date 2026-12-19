import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    layers: 'cause-candidates',
    narrow: 'one-variable-at-a-time',
    facts: 'facts-hypotheses-unknowns',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      layers: '여섯 계층의 원인 후보와 관찰할 값',
      narrow: '한 번에 변수 하나만 바꾸기',
      facts: '사실 · 가설 · 미확인 나누기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      layers: 'Cause candidates and values to observe in six layers',
      narrow: 'Changing one variable at a time',
      facts: 'Separating facts, hypotheses, and unknowns',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
