import type { NarrationScript } from '@it-tech-blog/ui';

/** 15.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '작은 아이콘은 작은 목표일까요?', pause: 'think' },
      { text: '꼭 그렇지는 않습니다. 눌리는 영역이 목표예요.', pause: 'short' },
      { text: '이 페이지를 마치면, 크기와 실행 시점을 판정할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 아이콘과 눌리는 영역을 구별합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 최소 크기와 예외를 따로 판정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 뗄 때 실행하고 되돌릴 수 있게 만듭니다.',
        pause: 'section',
      },
    ],
    'size-and-exceptions': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 목표는 어디까지일까요?',
        pause: 'think',
      },
      { text: '포인터 동작을 받아들이는 영역 전체입니다.', pause: 'short' },
      { text: '최소 기준은 24 곱하기 24 CSS 픽셀이고 AA입니다.', pause: 'short' },
      { text: '44 곱하기 44는 AAA 기준이에요.', pause: 'short' },
      {
        target: 'table',
        text: '다섯 예외 표에서 간격과 동등한 대상을 먼저 봅니다.',
        pause: 'short',
      },
      { target: 'aside', text: '모든 목표에 여백을 두르라는 규칙은 아닙니다.', pause: 'short' },
      { text: '정리하면, 크기와 예외를 하나씩 따로 판정합니다.', pause: 'section' },
    ],
    'spacing-exception': [
      { target: ':scope > h2', text: '자, 간격 예외는 어떻게 잴까요?', pause: 'think' },
      { text: '작은 목표의 중심에 지름 24짜리 원을 놓습니다.', pause: 'short' },
      {
        target: ':scope > :not([data-narration="skip"]) table',
        text: '거리 표에서 중심 사이가 22이면 두 원이 겹쳐요.',
        pause: 'short',
      },
      { text: '28이면 겹치지 않습니다.', pause: 'short' },
      { text: '거리를 골라 그림과 견주어 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 여백의 너비가 아니라 원의 교차를 봅니다.', pause: 'section' },
    ],
    'pointer-cancellation': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 언제 실행해야 할까요?',
        pause: 'think',
      },
      { text: '누를 때가 아니라 뗄 때입니다.', pause: 'short' },
      { target: 'table', text: '네 조건 표에서 하나만 지켜도 됩니다.', pause: 'short' },
      { text: '버튼의 click에서만 실행하면 앞의 두 조건을 함께 지켜요.', pause: 'short' },
      { target: 'aside', text: '취소 이벤트를 듣는 것만으로는 충분하지 않습니다.', pause: 'short' },
      { text: '정리하면, 한 곳에서 실행하고 되돌리기를 둡니다.', pause: 'section' },
    ],
    'cancel-practice': [
      { target: ':scope > h2', text: '자, 눌렀다가 취소해 볼까요?', pause: 'short' },
      { target: 'ol', text: '버튼을 누른 채 밖으로 끌어 놓습니다.', pause: 'short' },
      { text: '실행 횟수가 그대로인지 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 누름만으로는 아무것도 바뀌지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 목표는 아이콘이 아니라 눌리는 영역입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 최소 크기와 다섯 예외를 따로 판정합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, click 한 곳에서 실행하고 되돌리기를 둡니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 눌리는 영역이 목표입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 끌지 못하는 사람의 길을 만듭니다.', pause: 'section' },
    ],
  },
};
