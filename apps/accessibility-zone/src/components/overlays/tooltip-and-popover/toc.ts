import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tooltip: 'tooltip-contract',
    tooltipPractice: 'tooltip-practice',
    popover: 'popover-for-controls',
    popoverPractice: 'popover-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tooltip: 'Tooltip은 조작할 것이 없는 짧은 설명이다',
      tooltipPractice: 'Tooltip을 열고 유지하고 닫아 보기',
      popover: '링크와 버튼이 필요하면 버튼으로 여는 Popover',
      popoverPractice: 'Popover 안으로 들어갔다 나오기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tooltip: 'A tooltip is a short description with nothing to operate',
      tooltipPractice: 'Opening, keeping, and closing a tooltip',
      popover: 'When links and buttons are needed, a popover opened by a button',
      popoverPractice: 'Going into the popover and out again',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
