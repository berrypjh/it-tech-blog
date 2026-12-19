import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    stages: 'procurement-stages',
    scope: 'supplier-evidence-scope',
    claims: 'statements-and-claims',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      stages: '구매 전 요구부터 종료 기준까지',
      scope: '공급자 자료의 범위를 실제 연동과 대조하기',
      claims: '서식 · 보고서 · 안내문 · 적합성 주장 구분하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      stages: 'From pre-purchase requirements to exit criteria',
      scope: 'Checking the scope of supplier material against the real integration',
      claims: 'Telling template, report, statement, and conformance claim apart',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
