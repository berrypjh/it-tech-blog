import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    reasons: 'why-add',
    plan: 'plan-table',
    five: 'five-environments',
    notRun: 'not-run-alternatives',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      reasons: '추가 조합을 고르는 이유',
      plan: '한 표로 쓰는 계획',
      five: '다섯 환경의 진입 · 종료와 한 가지 시도',
      notRun: '실행하지 못할 때 남기는 것',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      reasons: 'Why add a combination',
      plan: 'The plan in one table',
      five: 'Entry, exit, and one attempt in five environments',
      notRun: 'What to leave when you cannot run it',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
