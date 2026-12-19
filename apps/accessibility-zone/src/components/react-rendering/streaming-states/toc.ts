import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    moments: 'three-moments',
    boundary: 'boundary-design',
    practice: 'stream-practice',
    record: 'mismatch-and-record',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      moments: '서버 HTML · hydration · 늦은 조각 나누기',
      boundary: '경계 밖과 안에 둘 것',
      practice: '실제 경계로 대기 · 빈 결과 · 실패 보기',
      record: '불일치 피하기와 운영 모드 기록',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      moments: 'Separating server HTML, hydration, and late pieces',
      boundary: 'What goes outside and inside the boundary',
      practice: 'Waiting, no results, and failure with a real boundary',
      record: 'Avoiding mismatches and recording in production mode',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
