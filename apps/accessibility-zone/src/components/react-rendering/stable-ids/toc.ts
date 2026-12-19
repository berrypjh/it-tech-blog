import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    relations: 'ids-and-relations',
    useId: 'use-id',
    error: 'error-state',
    practice: 'repeat-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      relations: '반복해서 그리면 깨지는 id',
      useId: 'useId와 key의 서로 다른 역할',
      error: '오류가 있을 때만 붙이는 관계',
      practice: '순서 · 추가 · 삭제 뒤에도 이어지는지 확인하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      relations: 'IDs that break when rendered repeatedly',
      useId: 'The different roles of useId and key',
      error: 'Relationships attached only while there is an error',
      practice: 'Checking they hold after reordering, adding, and removing',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
