import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    table: 'handover-table',
    scenarios: 'two-release-scenarios',
    cases: 'hard-cases',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      table: '제품 단위 인수표 쓰기',
      scenarios: '같은 수정, 두 가지 출시 시나리오',
      cases: '기한 초과 · 담당 부재 · 엇갈린 평가',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      table: 'Writing a product handover table',
      scenarios: 'The same fix, two release scenarios',
      cases: 'Overdue, no owner, and diverging assessments',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
