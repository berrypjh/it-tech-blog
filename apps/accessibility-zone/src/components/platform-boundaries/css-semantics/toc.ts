import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    generated: 'generated-content',
    display: 'display-contents',
    evidence: 'reading-evidence',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      generated: '생성 콘텐츠로 넣은 상태와 문서의 글자',
      display: 'display: contents와 display: none 견주기',
      evidence: '읽은 값이 증명하는 것과 문서의 지위',
      task: '최종 과업: S17 공지가 사라진 경계 찾기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      generated: 'A status in generated content and in document text',
      display: 'Comparing display: contents and display: none',
      evidence: 'What a read value proves, and the status of each document',
      task: 'Final task: finding the boundary where the S17 notice disappeared',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
