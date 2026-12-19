import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    row: 'contract-row',
    toggle: 'toggle-or-command',
    states: 'states-and-return',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      row: '계약을 한 행으로 적기',
      toggle: '토글과 명령 버튼 구분하기',
      states: '비활성 · 대기 · 오류 · 제거와 복귀',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      row: 'Writing a contract as one row',
      toggle: 'Telling a toggle from a command button',
      states: 'Unavailable, waiting, error, removal, and return',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
