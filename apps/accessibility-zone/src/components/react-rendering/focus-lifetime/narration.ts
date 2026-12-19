import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '화면을 다시 그리면 초점은 어디로 갈까요?', pause: 'think' },
      { text: '요소가 유지되면 남고, 사라지면 잃습니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 사라진 뒤의 초점 자리를 정할 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 유지되는 것과 사라지는 것을 구별합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, ref와 Effect가 움직이는 시점을 봐요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 지운 뒤의 초점 정책을 정합니다.',
        pause: 'section',
      },
    ],
    'state-and-position': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 순서를 뒤집으면 적던 글은 어디에 남을까요?',
        pause: 'think',
      },
      { text: '같은 key의 줄에 남습니다.', pause: 'short' },
      { text: '초점은 누른 버튼에 있어요. key가 실패한 것이 아닙니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 key가 바뀌면 state와 노드와 초점이 모두 사라집니다.',
        pause: 'short',
      },
      { target: 'aside', text: '옮겨진 노드의 초점은 실습에서 관찰해 확인합니다.', pause: 'short' },
      { text: '정리하면, 같은 key는 유지하고 다른 key는 새로 만듭니다.', pause: 'section' },
    ],
    'ref-timing': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 초점은 언제 옮겨야 할까요?',
        pause: 'think',
      },
      { text: '문서에 반영된 뒤에 옮깁니다. 이 단계를 commit이라고 해요.', pause: 'short' },
      { text: 'ref는 commit 때 실제 노드로 채워집니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 Effect는 commit 뒤에, 정리 함수는 사라질 때 실행됩니다.',
        pause: 'short',
      },
      { text: 'StrictMode의 추가 실행은 개발 중에만 일어나요.', pause: 'short' },
      { text: '정리하면, 확인한 뒤에 옮기고 타이머는 정리합니다.', pause: 'section' },
    ],
    'removal-policy': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 편집하던 행을 지우면 초점은 어디로 갈까요?',
        pause: 'think',
      },
      { text: '지우기 전에 갈 곳을 정해 둡니다.', pause: 'short' },
      {
        target: 'table',
        text: '정책 표의 순서는 다음 행, 이전 행, 추가 버튼입니다.',
        pause: 'short',
      },
      { text: '일부러 비운 초안은 되돌릴 수 있게 보관해요.', pause: 'short' },
      { text: '정리하면, 초점은 한 곳에서 한 번만 옮깁니다.', pause: 'section' },
    ],
    'lifetime-practice': [
      { target: ':scope > h2', text: '자, 직접 따라가 볼까요?', pause: 'short' },
      { text: '글을 적고, 순서를 뒤집고, 행을 지워 보세요.', pause: 'short' },
      { text: '값과 초점을 견줍니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 놓친 초점만 되돌리고 끌어오지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 같은 key는 state와 노드를 유지합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 초점은 commit 뒤에 확인하고 옮깁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 지우기 전에 다음, 이전, 추가 버튼 순서로 정합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 초점은 요소를 따라갑니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음 페이지의 질문입니다. 창을 문서의 다른 곳에 그리면 어떻게 될까요?',
        pause: 'section',
      },
    ],
  },
};
