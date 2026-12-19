import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tree: 'react-tree-vs-dom',
    host: 'stable-host',
    dialog: 'dialog-through-portal',
    practice: 'portal-practice',
    record: 'comparison-record',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tree: 'React 부모와 DOM 조상',
      host: '안정적인 host 준비하기',
      dialog: 'Portal 안의 대화상자 열고 닫기',
      practice: '닫는 경로와 복귀 확인하기',
      record: 'JSX에서 복귀까지의 비교표와 수동 확인',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tree: 'React parent and DOM ancestor',
      host: 'Preparing a stable host',
      dialog: 'Opening and closing a dialog inside a portal',
      practice: 'Checking closing paths and return',
      record: 'A comparison from JSX to return, and manual checks',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
