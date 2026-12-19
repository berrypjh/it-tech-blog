import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    separate: 'focus-and-selection',
    contract: 'multi-select-contract',
    practice: 'multi-select-practice',
    changes: 'when-the-list-changes',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      separate: '초점이 있는 항목과 선택한 항목은 다른 값이다',
      contract: '다중 선택의 속성과 키 정책',
      practice: '실습: 움직이고, 켜고 끄고, 나갔다 들어오기',
      changes: '목록이 바뀔 때 선택과 초점',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      separate: 'The focused option and the selected options are different values',
      contract: 'Attributes and key policy for multiple selection',
      practice: 'Exercise: move, toggle, leave, and re-enter',
      changes: 'Selection and focus when the list changes',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
