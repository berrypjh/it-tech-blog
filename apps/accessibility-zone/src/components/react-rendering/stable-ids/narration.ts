import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '입력이 여럿이면 id는 어떻게 지을까요?', pause: 'think' },
      { text: '손으로 적지 않고 useId로 만듭니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 반복되는 입력의 관계를 지킬 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 손으로 적은 id가 겹치는 이유를 봅니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, useId와 key의 역할을 나눠요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 오류일 때만 붙이는 관계를 다룹니다.',
        pause: 'section',
      },
    ],
    'ids-and-relations': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 같은 id가 둘이면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '라벨이 다른 편집기의 입력에 붙을 수 있어요.', pause: 'short' },
      { text: 'id는 문서에서 하나뿐이어야 합니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 반복해서 그릴 때 생기는 네 가지 어긋남을 정리합니다.',
        pause: 'short',
      },
      { text: '정리하면, 손으로 적은 id는 반복 렌더에서 겹칩니다.', pause: 'section' },
    ],
    'use-id': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 겹치지 않는 id는 누가 만들까요?',
        pause: 'think',
      },
      { text: 'useId가 인스턴스마다 다른 값을 돌려줍니다.', pause: 'short' },
      { text: 'useId는 자식 컴포넌트의 맨 위에서 불러요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 key는 React가 읽고, useId는 문서에 id로 남습니다.',
        pause: 'short',
      },
      { text: '서버와 브라우저의 트리가 같아야 useId의 값도 같아요.', pause: 'short' },
      { text: '정리하면, key는 인스턴스를, useId는 문서의 id를 맡습니다.', pause: 'section' },
    ],
    'error-state': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 오류 참조는 언제 붙일까요?',
        pause: 'think',
      },
      { text: '오류 글이 문서에 있을 때만 붙입니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 고친 뒤에는 오류가 사라지고 기본 안내는 남아요.',
        pause: 'short',
      },
      { text: '정리하면, 오류는 제 편집기의 state를 따라갑니다.', pause: 'section' },
    ],
    'repeat-practice': [
      { target: ':scope > h2', text: '자, 직접 바꿔 볼까요?', pause: 'short' },
      { text: '순서를 바꾸고, 편집기를 더하고, 지워 보세요.', pause: 'short' },
      { text: '겹치는 id가 0인지 봅니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 순서와 수가 바뀌어도 관계는 이어집니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 손으로 적은 id는 두 번 그리면 겹칩니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, useId는 맨 위에서 부르고 key와 역할을 나눕니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 오류일 때만 오류 표시와 참조를 둡니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, id는 useId로 만듭니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지의 질문입니다. 다시 그리면 초점은 어디로 갈까요?', pause: 'section' },
    ],
  },
};
