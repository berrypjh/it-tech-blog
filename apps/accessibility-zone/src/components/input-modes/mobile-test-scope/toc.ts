import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    terms: 'responsive-is-not-mobile',
    scope: 'four-environments',
    record: 'recording-the-scope',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      terms: '반응형과 모바일은 서로 다른 축이다',
      scope: '같은 과업을 네 환경에 대입하기',
      record: '확인한 범위를 한 줄로 기록하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      terms: 'Responsive and mobile are different axes',
      scope: 'Placing one task in four environments',
      record: 'Recording what was checked in one line',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
