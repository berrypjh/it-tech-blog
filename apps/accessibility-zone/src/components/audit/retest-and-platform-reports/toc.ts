import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    retest: 'fix-and-retest',
    platform: 'platform-report-draft',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      retest: '수정 전후를 같은 조건으로 재검증하기',
      platform: '플랫폼 결함 제보 초안 쓰기',
      task: '최종 과업: 다른 검토자가 같은 조건으로 재검증할 수 있는 감사 보고서 작성',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      retest: 'Retesting before and after a fix under the same conditions',
      platform: 'Drafting a platform defect report',
      task: 'Final task: write an audit report another reviewer can retest under the same conditions',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
