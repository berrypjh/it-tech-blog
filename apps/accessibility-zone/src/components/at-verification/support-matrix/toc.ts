import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tiers: 'scope-and-tiers',
    environment: 'environment-record',
    tasks: 'task-set',
    verdict: 'verdict-rules',
    template: 'record-template',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tiers: '필수 지원 · 탐색적 확인 · 미확인 나누기',
      environment: '환경표에 적을 것',
      tasks: '18장에서 반복할 과업',
      verdict: '시작 · 중단 · 원복과 판정 기준',
      template: '복사해 쓰는 기록 칸',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tiers: 'Sorting into required, exploratory, and not checked',
      environment: 'What goes in the environment table',
      tasks: 'The tasks repeated in chapter 18',
      verdict: 'Start, stop, restore, and pass criteria',
      template: 'A record template to copy',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
