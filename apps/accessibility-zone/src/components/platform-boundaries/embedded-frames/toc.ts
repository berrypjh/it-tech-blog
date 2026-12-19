import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    names: 'three-names',
    practice: 'frame-practice',
    origin: 'origin-and-evidence',
    duty: 'responsibility',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      names: '프레임 제목 · 문서 제목 · 내부 이름은 각자의 책임',
      practice: '프레임 안팎을 키보드로 드나들기',
      origin: '저작 통제와 출처, 그리고 관찰의 근거',
      duty: '통합자와 공급자의 책임 범위',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      names: 'Frame title, document title, and inner names each have an owner',
      practice: 'Moving in and out of the frame by keyboard',
      origin: 'Authoring control, origin, and the basis of an observation',
      duty: 'What the integrator and the supplier are each responsible for',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
