import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '행과 열이 있으면 모두 그리드일까요?', pause: 'think' },
      { text: '아닙니다. 읽기만 한다면 표로 충분합니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 작업에 맞는 구조를 고를 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 작업을 셋으로 나눕니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 정렬 버튼이 있는 표를 봐요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 트리와 트리그리드를 구분합니다.',
        pause: 'section',
      },
    ],
    'three-tasks': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 구조는 무엇이 정할까요?',
        pause: 'think',
      },
      { text: '자료가 아니라 작업이 정합니다.', pause: 'short' },
      {
        target: 'table',
        text: '작업 표에서 아래로 갈수록 작성자가 맡는 키가 늘어납니다.',
        pause: 'short',
      },
      { text: '정리하면, 위 칸으로 끝나는 작업을 아래 칸으로 만들지 않습니다.', pause: 'section' },
    ],
    'table-for-reading': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 정렬 버튼이 있으면 그리드일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 표 그대로 둡니다.', pause: 'short' },
      { target: 'table', text: '회차 표에는 페이지가 더한 키 처리가 없어요.', pause: 'short' },
      { text: '정리하면, 헤더 칸에 버튼을 넣고 정렬 상태만 적습니다.', pause: 'section' },
    ],
    'grid-for-cell-work': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 그리드는 언제 쓸까요?',
        pause: 'think',
      },
      { text: '셀 하나하나를 조작할 때입니다.', pause: 'short' },
      {
        target: 'table',
        text: '책임 표의 다섯 가지를 모두 작성자가 맡습니다.',
        pause: 'short',
      },
      { text: '정리하면, 모양이 아니라 작업의 양으로 고릅니다.', pause: 'section' },
    ],
    'tree-or-treegrid': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 계층이 있으면 무엇을 쓸까요?',
        pause: 'think',
      },
      { text: '먼저 펼침으로 충분한지 봅니다.', pause: 'short' },
      {
        target: 'table',
        text: '구조 표에서 열까지 읽어야 할 때만 트리그리드입니다.',
        pause: 'short',
      },
      { text: '정리하면, 나란히 놓는다고 열이 되지는 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 읽기만 한다면 네이티브 표를 씁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 셀을 오가며 조작할 때 그리드를 씁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 계층에 열이 더해질 때만 트리그리드입니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 작업이 정합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 그리드를 실제로 만들어 봅니다.', pause: 'section' },
    ],
  },
};
