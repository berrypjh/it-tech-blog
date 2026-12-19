import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    missing: 'missing-information',
    record: 'reproduction-record',
    limits: 'too-minimal-and-not-reproduced',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      missing: '제보 한 줄에서 빠진 정보 찾기',
      record: '최소 재현 기록 쓰기',
      limits: '너무 줄인 재현과 재현 안 됨',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      missing: 'Finding what is missing in a one-line report',
      record: 'Writing a minimal reproduction record',
      limits: 'Over-minimized reproductions and “could not reproduce”',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
