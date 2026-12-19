import type { NarrationScript } from '@it-tech-blog/ui';

/** 13.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '모달을 열면 초점은 어디에 둘까요?', pause: 'think' },
      { text: '창의 내용에 맞는 자리에 둡니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 열고 닫고 돌아오는 길을 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 이름과 설명을 잇습니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 처음 초점의 자리를 정해요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 닫는 길을 한 곳에서 정리합니다.',
        pause: 'section',
      },
    ],
    'name-and-description': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 창의 이름은 어디서 올까요?',
        pause: 'think',
      },
      { text: '창 안에 보이는 제목에서 옵니다.', pause: 'short' },
      { text: '설명은 짧은 메시지에만 잇습니다.', pause: 'short' },
      { text: '정리하면, 긴 안내는 처음부터 직접 읽게 합니다.', pause: 'section' },
    ],
    'initial-focus': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 첫 버튼이 늘 알맞은 자리일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 내용에 따라 자리가 달라져요.', pause: 'short' },
      {
        target: 'table',
        text: '처음 초점 표에서 삭제 확인은 취소 버튼에서 시작합니다.',
        pause: 'short',
      },
      { target: 'aside', text: 'dialog 요소 자체에는 tabindex를 주지 않습니다.', pause: 'short' },
      { text: '정리하면, 자리는 autofocus로 고릅니다.', pause: 'section' },
    ],
    'closing-and-return': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 닫힘은 어디서 처리할까요?',
        pause: 'think',
      },
      { text: 'close 이벤트 한 곳에서 처리합니다.', pause: 'short' },
      {
        target: 'table',
        text: '닫는 길 표에서 어느 길이든 초점은 연 버튼으로 돌아옵니다.',
        pause: 'short',
      },
      { text: '정리하면, 브라우저가 하는 일에 다른 코드를 겹치지 않습니다.', pause: 'section' },
    ],
    'modal-practice': [
      { target: ':scope > h2', text: '자, 세 모달을 열고 닫아 볼까요?', pause: 'short' },
      { target: 'ol', text: '창마다 처음 초점이 어디인지 먼저 예상합니다.', pause: 'short' },
      { text: '네 가지 길로 닫아 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 닫은 뒤에는 연 버튼에서 다시 시작합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 이름은 보이는 제목으로 잇습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 처음 초점은 내용에 맞게 고릅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 닫힘은 한 곳에서 한 번만 정리합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 내용에 맞는 자리입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 짧은 도움말은 언제 사라져야 하는지 봅니다.', pause: 'section' },
    ],
  },
};
