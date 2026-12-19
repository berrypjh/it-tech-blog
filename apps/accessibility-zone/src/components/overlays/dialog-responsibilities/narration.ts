import type { NarrationScript } from '@it-tech-blog/ui';

/** 13.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '모달은 누가 만들어 줄까요?', pause: 'think' },
      { text: '여는 메서드를 고르면 브라우저가 만들어 줍니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 직접 만들 때의 책임을 짚을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 두 메서드의 차이를 구분합니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 실제 화면에서 값을 대조해요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 역할만으로 생기지 않는 동작을 짚습니다.',
        pause: 'section',
      },
    ],
    'show-or-show-modal': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 모달인지는 무엇이 정할까요?',
        pause: 'think',
      },
      { text: '요소가 아니라 여는 메서드가 정합니다.', pause: 'short' },
      {
        target: 'table',
        text: '차이 표에서 showModal만 문서의 나머지를 멈춥니다.',
        pause: 'short',
      },
      { target: 'aside', text: 'open 속성만 써서는 모달이 되지 않습니다.', pause: 'short' },
      { text: '정리하면, 열 때와 닫을 때 모두 메서드를 부릅니다.', pause: 'section' },
    ],
    'native-dialog-practice': [
      { target: ':scope > h2', text: '자, 두 창을 열어 견줘 볼까요?', pause: 'short' },
      { target: 'ol', text: '창을 연 채로 배경 버튼을 눌러 봅니다.', pause: 'short' },
      { text: '횟수가 올라가는지 확인해 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 배경이 눌리면 모달이 아닙니다.', pause: 'section' },
    ],
    'custom-dialog-responsibilities': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 역할만 붙이면 될까요?',
        pause: 'think',
      },
      { text: '안 됩니다. 역할은 알리기만 하고 동작은 만들지 않아요.', pause: 'short' },
      {
        target: 'table',
        text: '책임 표에서 배경 차단과 초점은 작성자의 일이 됩니다.',
        pause: 'short',
      },
      { text: '정리하면, 브라우저가 하는 일을 다시 만들지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 모달은 showModal이 만듭니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 배경이 실제로 눌리는지로 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 역할과 aria-modal은 동작을 만들지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 브라우저가 만들어 줍니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 모달을 열면 초점을 어디에 둘지 봅니다.', pause: 'section' },
    ],
  },
};
