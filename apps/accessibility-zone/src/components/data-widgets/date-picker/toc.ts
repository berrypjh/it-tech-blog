import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    input: 'direct-entry-first',
    calendar: 'calendar-contract',
    practice: 'date-picker-practice',
    values: 'date-only-values',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      input: '직접 입력만으로 끝낼 수 있어야 한다',
      calendar: '달력은 대화상자 안의 격자다',
      practice: '실습: 입력하고, 달력에서 옮기고, 경계 넘기',
      values: '날짜 값과 표시를 나눈다',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      input: 'Typing alone must be enough to finish',
      calendar: 'The calendar is a grid inside a dialog',
      practice: 'Exercise: type, move in the calendar, and cross boundaries',
      values: 'Separating the date value from its display',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
