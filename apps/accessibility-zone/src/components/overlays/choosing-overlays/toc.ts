import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    inline: 'inline-first',
    questions: 'three-questions',
    cases: 'four-cases',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      inline: '띄우기 전에 본문에 둘 수 있는지 먼저 본다',
      questions: '의미 · 표시 방식 · 모달 여부는 서로 다른 질문이다',
      cases: '같은 행사 화면의 네 요구에 맞는 것 고르기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      inline: 'Check first whether it can stay in the page',
      questions: 'Semantics, presentation, and modality are separate questions',
      cases: 'Choosing what fits four needs on one event screen',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
