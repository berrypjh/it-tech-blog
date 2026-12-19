import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    state: 'state-and-position',
    timing: 'ref-timing',
    removal: 'removal-policy',
    practice: 'lifetime-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      state: '다시 그리기와 새로 만들기',
      timing: 'ref가 가리키는 시점과 Effect의 정리',
      removal: '지운 뒤의 초점 정책',
      practice: '값 · 선택 범위 · 초점을 따라가 보기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      state: 'Re-rendering and recreating',
      timing: 'When a ref points, and cleaning up Effects',
      removal: 'A focus policy after removal',
      practice: 'Following the value, selection range, and focus',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
