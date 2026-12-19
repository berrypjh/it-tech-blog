import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.6 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '오른쪽 화살표는 펼칠까요, 들어갈까요?', pause: 'think' },
      { text: '접혀 있으면 펼치고, 펼쳐 있으면 들어갑니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 트리와 트리그리드를 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 트리의 세 상태를 나눕니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 늦게 오는 자식을 다뤄요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 트리그리드의 초점 모델을 정합니다.',
        pause: 'section',
      },
    ],
    'tree-keys-and-states': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 가지에는 상태가 몇 개 있을까요?',
        pause: 'think',
      },
      { text: '셋입니다. 활성, 선택, 확장이에요.', pause: 'short' },
      {
        target: 'table',
        text: '키 표에서 왼쪽 화살표는 접거나 부모로 갑니다.',
        pause: 'short',
      },
      { text: '정리하면, 끝 가지에는 확장 상태를 붙이지 않습니다.', pause: 'section' },
    ],
    'tree-practice': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 직접 펼치고 골라 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '펼치고 들어가 회차를 고른 다음, 접습니다.', pause: 'short' },
      { text: '마지막 지역은 늦게 옵니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      {
        target: 'table',
        text: '처리 표에서 응답 전에 접으면 다시 펼치지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 안내는 가지가 아니라 나무 밖의 글로 둡니다.', pause: 'section' },
    ],
    'treegrid-focus-model': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 초점은 행에 둘까요, 칸에 둘까요?',
        pause: 'think',
      },
      { text: '먼저 정해야 합니다. 이 예제는 칸입니다.', pause: 'short' },
      {
        target: 'table',
        text: '모델 표에서 칸 모델의 화살표는 언제나 옆 칸으로 갑니다.',
        pause: 'short',
      },
      { text: '정리하면, 펼침은 첫 칸의 엔터로 합니다.', pause: 'section' },
    ],
    'treegrid-practice': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 칸을 옮기며 펼쳐 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '오른쪽 화살표는 옆 칸으로, 엔터는 펼칩니다.', pause: 'short' },
      { text: '같은 열에서 좌석을 견줘 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 열을 읽지 않는다면 트리가 더 단순합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 활성과 선택과 확장은 다른 상태입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 가려진 자손에 초점 자리를 남기지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 늦게 온 자식은 접힌 가지를 다시 펼치지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 상태에 따라 다릅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 날짜를 입력하고 달력에서 고릅니다.', pause: 'section' },
    ],
  },
};
