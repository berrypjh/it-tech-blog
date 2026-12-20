import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    fix: 'my-fix-first',
    reference: 'reference-screen',
    patch: 'patch-notes',
    limits: 'steps-and-limits',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      fix: '내 수정 먼저: 과업과 절차',
      reference: '참조 화면으로 한 과정 해 보기',
      patch: '패치 해설: 증상에서 검증할 조건까지',
      limits: '단계 변경과 문서 이동, 이 화면이 말하지 않는 것',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      fix: 'My fix first: the task and the procedure',
      reference: 'Going through the process on the reference screen',
      patch: 'Patch notes: from symptom to the conditions to verify',
      limits: 'Step changes and document navigation, and what this screen does not say',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
