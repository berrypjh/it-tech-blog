import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    start: 'start-stop-restore',
    modes: 'modes-and-keys',
    route: 'task-route',
    cases: 'reading-cases',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      start: '시작 · 중단 · 종료를 먼저',
      modes: '탐색 모드와 포커스 모드, 키가 가는 곳',
      route: '세 과업을 NVDA로 하기',
      cases: '차이를 가르는 사례와 브라우저 비교',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      start: 'Start, stop, and quit first',
      modes: 'Browse mode, focus mode, and where keys go',
      route: 'Doing the three tasks with NVDA',
      cases: 'Cases that separate the differences, and comparing browsers',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
