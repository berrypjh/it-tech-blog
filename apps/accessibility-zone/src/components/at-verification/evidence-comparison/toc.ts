import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    axes: 'difference-axes',
    cases: 'fixed-cases',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      axes: '세 축으로 나눠 적기',
      cases: '가상 사례 다섯 개 읽기',
      task: '최종 과업: 두 환경의 증거를 대조해 결함 보고서 쓰기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      axes: 'Writing on three axes',
      cases: 'Reading five fictional cases',
      task: 'Final task: compare evidence from two environments and write a defect report',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
