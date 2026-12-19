import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    variant: 'one-variant',
    stages: 'three-stages',
    scope: 'collection-scope',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      variant: '실제 스토리에서 하나의 변형 읽기',
      stages: '변형 · 조합 · 소비 화면의 세 단계',
      scope: '수집 범위와 검사 범위 확인하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      variant: 'Reading one variant in a real story',
      stages: 'Three stages: variant, combination, consumer screen',
      scope: 'Confirming what is collected and what is checked',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
