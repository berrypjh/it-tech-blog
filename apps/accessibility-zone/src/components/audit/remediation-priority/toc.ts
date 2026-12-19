import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    findings: 'three-findings',
    columns: 'separate-columns',
    alt: 'when-the-alternative-disappears',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      findings: '세 발견을 같은 열로 견주기',
      columns: '심각도 · 순서 · 기준 수준 · 비용을 따로 두기',
      alt: '대안이 사라지면 순서가 어떻게 바뀌는가',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      findings: 'Comparing three findings in the same columns',
      columns: 'Keeping severity, order, level, and cost apart',
      alt: 'How the order changes when the alternative disappears',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
