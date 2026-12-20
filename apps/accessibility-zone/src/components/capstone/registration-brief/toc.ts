import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    brief: 'task-brief',
    records: 'situation-records',
    plan: 'scope-and-plan',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      brief: '과제 BK-23: 목표와 제보 두 건',
      records: '상황 기록 두 개 읽기',
      plan: '범위를 정하고 재현 계획 적기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      brief: 'Task BK-23: the goal and two reports',
      records: 'Reading the two situation records',
      plan: 'Setting the scope and writing the reproduction plan',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
