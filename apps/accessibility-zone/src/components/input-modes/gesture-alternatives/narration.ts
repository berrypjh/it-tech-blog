import type { NarrationScript } from '@it-tech-blog/ui';

/** 15.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '끌지 못하는 사람은 순서를 어떻게 바꿀까요?', pause: 'think' },
      { text: '한 번 누르는 버튼으로 바꿉니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 끌기에 같은 결과의 길을 더할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 제스처와 드래그를 따로 판정합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 임시 위치와 확정된 순서를 나눠요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 두 길이 같은 순서에 닿는지 확인합니다.',
        pause: 'section',
      },
    ],
    'gestures-and-dragging': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 화살표 키를 더하면 충분할까요?',
        pause: 'think',
      },
      { text: '충분하지 않아요. 터치 화면에는 키보드가 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '두 기준의 표에서 제스처와 드래그는 대상이 다릅니다.',
        pause: 'short',
      },
      { text: '드래그는 시작과 끝만 뜻을 가져요.', pause: 'short' },
      { target: 'aside', text: '그래서 포인터로 누르는 대안이 따로 필요합니다.', pause: 'short' },
      { text: '정리하면, 두 기준을 따로 판정합니다.', pause: 'section' },
    ],
    'single-pointer-alternatives': [
      { target: ':scope > h2', text: '자, 대안은 어떤 모습일까요?', pause: 'short' },
      {
        target: 'table',
        text: '대안 표에서 두 손가락 확대에는 확대 버튼을 둡니다.',
        pause: 'short',
      },
      { text: '순서 바꾸기에는 위로와 아래로 버튼을 둬요.', pause: 'short' },
      { text: '정리하면, 한 점을 누르는 것으로 같은 결과에 닿습니다.', pause: 'section' },
    ],
    'temporary-and-confirmed': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 끌다가 끊기면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '원래 순서가 남아야 합니다.', pause: 'short' },
      { text: '그래서 끄는 동안에는 임시 위치만 바꿔요.', pause: 'short' },
      {
        target: 'table',
        text: '끝나는 방식 표에서 순서가 바뀌는 경우는 하나뿐입니다.',
        pause: 'short',
      },
      { target: 'aside', text: '스크롤을 막는 설정은 손잡이에만 겁니다.', pause: 'short' },
      { text: '정리하면, 유효한 자리에 놓았을 때만 확정합니다.', pause: 'section' },
    ],
    'reorder-practice': [
      { target: ':scope > h2', text: '자, 두 길로 같은 순서를 만들어 볼까요?', pause: 'short' },
      { target: 'ol', text: '먼저 끌어서 옮기고, 처음 순서로 되돌립니다.', pause: 'short' },
      { text: '그다음 버튼으로 옮겨 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 두 길의 결과는 같은 DOM 순서입니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 제스처와 드래그는 서로 다른 기준입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 대안은 포인터로 한 점을 누르는 조작입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 임시 위치를 버리면 원래 순서가 남습니다.',
        pause: 'short',
      },
      { text: '처음 질문에 답하면, 버튼으로 바꿉니다. 이 페이지는 여기까지예요.', pause: 'short' },
      { text: '다음 페이지에서는, 화면을 돌리고 키보드가 올라올 때를 봅니다.', pause: 'section' },
    ],
  },
};
