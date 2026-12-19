import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    name: 'name-and-description',
    focus: 'initial-focus',
    closing: 'closing-and-return',
    practice: 'modal-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      name: '이름은 보이는 제목으로, 설명은 짧은 메시지에만',
      focus: '처음 초점의 자리는 내용이 정한다',
      closing: '닫는 길은 여럿이고 정리는 한 곳에서 한다',
      practice: '세 모달을 열고 닫으며 초점 따라가기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      name: 'Name from the visible title, description only for a short message',
      focus: 'The content decides where initial focus goes',
      closing: 'Several ways to close, one place to clean up',
      practice: 'Following focus while opening and closing three modals',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
