import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    contract: 'combobox-contract',
    policy: 'four-values-and-keys',
    practice: 'combobox-practice',
    async: 'late-responses-and-ime',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      contract: '초점은 입력 칸에 두고 후보는 ID로 가리킨다',
      policy: '입력한 글자 · 가리키는 후보 · 확정한 값과 키 정책',
      practice: '실습: 늦게 온 응답과 취소, 그리고 명시적 확정',
      async: '후보가 늦게 올 때와 한글 조합',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      contract: 'Focus stays in the input and a suggestion is referred to by ID',
      policy: 'Typed text, active suggestion, committed value, and the key policy',
      practice: 'Exercise: a late response, cancel, and explicit commit',
      async: 'When suggestions arrive late, and Hangul composition',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
