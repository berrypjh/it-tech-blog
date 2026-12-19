import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    locate: 'locate-and-assert',
    path: 'key-path',
    practice: 'path-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      locate: '역할과 이름으로 찾고 상태 단언하기',
      path: '기대 경로와 어긋나는 단계',
      practice: '경로를 직접 따라가 확인하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      locate: 'Finding by role and name and asserting state',
      path: 'The expected path and where it diverges',
      practice: 'Following the path yourself',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
