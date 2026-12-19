import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    start: 'start-stop-restore',
    gestures: 'gestures-and-focus',
    route: 'task-route',
    direct: 'direct-touch-and-at',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      start: '두 플랫폼의 시작 · 정지 · 도움말',
      gestures: '대표 제스처와 접근성 초점',
      route: '네 단계 과업',
      direct: '직접 터치와 보조기술 경로를 따로 기록하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      start: 'Start, stop, and help on the two platforms',
      gestures: 'Representative gestures and accessibility focus',
      route: 'The four-step task',
      direct: 'Recording direct touch and the assistive technology path apart',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
