import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tool: 'tool-and-output',
    practice: 'editor-practice',
    round: 'round-trip',
    loss: 'transform-loss',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tool: '작성 도구의 접근성과 결과물의 접근성',
      practice: '편집 · 미리보기 · 발행 · 다시 편집',
      round: '왕복에서 남아야 하는 것',
      loss: '붙여넣기 · 정제 · 내보내기의 손실 진단하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tool: 'Accessibility of the tool and of its output',
      practice: 'Edit, preview, publish, edit again',
      round: 'What must survive the round trip',
      loss: 'Diagnosing loss in paste, sanitizing, and export',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
