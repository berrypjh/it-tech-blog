import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    kinds: 'three-kinds',
    audit: 'popover-audit',
    decide: 'adopt-hold-replace',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      kinds: '동작 도구 · 완성형 UI · 네이티브 비교하기',
      audit: '설정 팝오버를 근거별로 평가하기',
      decide: '도입 · 보류 · 교체 조건 정하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      kinds: 'Comparing behavior tools, finished UI, and native',
      audit: 'Evaluating the settings popover by kind of evidence',
      decide: 'Setting conditions to adopt, hold, or replace',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
