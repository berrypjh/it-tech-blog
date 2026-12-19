import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    methods: 'show-or-show-modal',
    practice: 'native-dialog-practice',
    responsibilities: 'custom-dialog-responsibilities',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      methods: '모달은 여는 메서드가 정한다',
      practice: 'show()와 showModal()로 열어 견주기',
      responsibilities: '직접 만들면 떠맡는 책임',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      methods: 'The opening method decides modality',
      practice: 'Opening with show() and showModal() to compare',
      responsibilities: 'What a custom dialog takes on',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
