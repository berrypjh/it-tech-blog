import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    scope: 'tree-scope',
    kinds: 'reference-kinds',
    practice: 'shadow-practice',
    styles: 'focus-and-styles',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      scope: '이름과 설명은 트리 안에서 완결한다',
      kinds: 'ID 참조 · 요소 참조 · ElementInternals 구분하기',
      practice: '두 트리의 체크박스와 두 개의 activeElement',
      styles: '포커스 표시와 스타일이 닿는 범위',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      scope: 'Names and descriptions are complete inside one tree',
      kinds: 'Telling ID references, element references, and ElementInternals apart',
      practice: 'Checkboxes in two trees and two activeElements',
      styles: 'Where the focus indicator and styles reach',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
