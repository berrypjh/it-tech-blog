import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    start: 'start-stop-restore',
    cursor: 'cursor-focus-group',
    rotor: 'rotor-route',
    transition: 'transition-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      start: '시작 · 중단 · 원복을 먼저',
      cursor: 'VoiceOver 커서 · 키보드 초점 · 그룹',
      rotor: 'Rotor로 찾고 세 과업 하기',
      transition: '경계를 드나드는 전이 과업과 사례',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      start: 'Start, stop, and restore first',
      cursor: 'VoiceOver cursor, keyboard focus, and groups',
      rotor: 'Finding with the rotor and doing the three tasks',
      transition: 'A transition task across a boundary, and cases',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
