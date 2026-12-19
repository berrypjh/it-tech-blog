import type { NarrationScript } from '@it-tech-blog/ui';

/** 13.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '버튼을 누르면 무엇을 띄워야 할까요?', pause: 'think' },
      { text: '띄울지 말지부터 정합니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 요구에 맞는 것을 고를 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 본문으로 충분한지 판단합니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 세 질문을 따로 나눠요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 네 요구에 맞는 것을 고릅니다.',
        pause: 'section',
      },
    ],
    'inline-first': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 꼭 띄워야 할까요?',
        pause: 'think',
      },
      { text: '본문에 둘 수 있으면 띄우지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '확인 순서 표에서 꼭 필요한 내용은 항상 보이게 둡니다.',
        pause: 'short',
      },
      { text: '정리하면, 떠 있는 것은 닫기와 돌아갈 자리를 만듭니다.', pause: 'section' },
    ],
    'three-questions': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 세 이름은 같은 종류일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 서로 다른 질문의 답이 섞여 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '세 질문 표는 의미와 표시 방식, 모달 여부를 나눕니다.',
        pause: 'short',
      },
      { target: 'aside', text: 'popover 속성은 표시 방식만 정합니다.', pause: 'short' },
      { text: '정리하면, 한 질문의 답이 다른 답을 대신하지 않습니다.', pause: 'section' },
    ],
    'four-cases': [
      { target: ':scope > h2', text: '자, 네 요구를 하나씩 골라 볼까요?', pause: 'short' },
      {
        target: 'table',
        text: '선택 표에서 배경을 막는 것은 삭제 확인 하나뿐입니다.',
        pause: 'short',
      },
      { text: '필터와 메모 창은 닫히는 조건이 다릅니다.', pause: 'short' },
      { text: '정리하면, 근거가 달라지면 답도 달라집니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 본문으로 충분한지 먼저 봅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 의미와 표시 방식과 모달 여부를 따로 정합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 답을 받아야 할 때만 배경을 막습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 띄울지부터 정합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 모달은 누가 만들어 주는지 봅니다.', pause: 'section' },
    ],
  },
};
