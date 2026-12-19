import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    compare: 'direct-vs-link',
    sources: 'four-sources',
    duty: 'app-responsibility',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      compare: '직접 방문과 Link 전환 기록하기',
      sources: '문서 · 구현 · 관찰 · 보완 나누기',
      duty: '앱이 맡을 일과 하지 않을 일',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      compare: 'Recording a direct visit and a Link transition',
      sources: 'Separating docs, implementation, observation, and additions',
      duty: 'What the app takes on and what it leaves alone',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
