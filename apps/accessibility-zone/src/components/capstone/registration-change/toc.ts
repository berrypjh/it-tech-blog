import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    contract: 'component-contract',
    regression: 'regression-proof',
    change: 'unknown-change',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      contract: '신청 부품의 계약 적기',
      regression: '회귀 검사가 결함을 잡는지 입증하기',
      change: '처음 보는 변경 요청',
      task: '최종 과업: 새 변경까지 근거로 설명하고 인계하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      contract: 'Writing the contract of the registration component',
      regression: 'Proving that the regression checks catch the defects',
      change: 'A change request you have not seen',
      task: 'Final task: explaining with evidence, up to the new change, and handing over',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
