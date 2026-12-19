import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    rule: 'act-rule',
    outcomes: 'five-outcomes',
    waivers: 'false-positives-and-waivers',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      rule: 'ACT 규칙 하나 읽기',
      outcomes: '다섯 결과를 사례로 구분하기',
      waivers: '오탐 주장, 예외, 유예 나누기',
      task: '최종 과업: 음소거 버튼의 수정 전후 근거 묶기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      rule: 'Reading one ACT rule',
      outcomes: 'Telling the five outcomes apart by case',
      waivers: 'Separating false-positive claims, exceptions, and waivers',
      task: 'Final task: bundle the evidence before and after fixing the mute button',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
