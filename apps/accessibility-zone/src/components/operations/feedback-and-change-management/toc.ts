import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    help: 'help-and-contact',
    changes: 'change-signals',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      help: '도움 수단의 위치와 연락 수단 구분하기',
      changes: '표준 · 플랫폼 · 부품 변경을 재검토 신호로 기록하기',
      task: '최종 과업: EVT-17을 접수하고, 회신한 뒤 변경으로 재발했을 때 다시 열기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      help: 'Telling the position of help from the means of contact',
      changes: 'Recording changes in standards, platforms, and parts as review signals',
      task: 'Final task: receive EVT-17, reply, and reopen it when a change brings it back',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
