import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    record: 'evidence-record',
    checks: 'two-checks',
    manual: 'keyboard-and-at',
    report: 'report-and-limits',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      record: '증거 기록: 누가 어디서 무엇을 확인했나',
      checks: '검사 두 개: 규칙 검사와 행동 검사',
      manual: '키보드와 실제 보조기술 기록',
      report: '판정과 한계를 보고서로 잇기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      record: 'The evidence record: who checked what, and where',
      checks: 'Two checks: a rule check and a behavior check',
      manual: 'Keyboard and real assistive technology records',
      report: 'Carrying verdicts and limits into a report',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
