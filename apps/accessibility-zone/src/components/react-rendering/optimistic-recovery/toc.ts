import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    model: 'state-model',
    policy: 'ownership-policy',
    task: 'final-task',
    focus: 'focus-and-boundaries',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      model: '확정값 · 표시 값 · 초안 · 오류 나누기',
      policy: '가장 최근의 유효한 요청이 화면을 가진다',
      task: '최종 과업: 뒤늦은 실패에도 S17 좌석 수와 입력 복구하기',
      focus: '초점 정책과 독립 경계',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      model: 'Separating confirmed value, displayed value, draft, and error',
      policy: 'The latest valid request owns the screen',
      task: 'Final task: recovering the S17 seat count and input through a late failure',
      focus: 'Focus policy and independent boundaries',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
