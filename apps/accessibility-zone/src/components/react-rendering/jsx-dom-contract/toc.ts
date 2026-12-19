import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    nodes: 'jsx-to-dom',
    order: 'props-order',
    form: 'ref-and-form',
    practice: 'button-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      nodes: 'JSX가 남기는 실제 노드',
      order: 'props 전개 순서와 핸들러 결합',
      form: 'ref · 폼 소유자 · disabled',
      practice: '한 번 누르면 한 동작인지 확인하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      nodes: 'The real nodes JSX leaves behind',
      order: 'Spread order of props and combining handlers',
      form: 'ref, form owner, and disabled',
      practice: 'Checking that one press does one thing',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
