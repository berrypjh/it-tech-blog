import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.8 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '문서에 없는 행은 몇 번째 행일까요?', pause: 'think' },
      { text: '문서를 세어서는 알 수 없습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 그린 것과 있는 것을 나눌 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 넷으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 세 기법을 서로 다른 문제로 나눕니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(2)', text: '그다음, 일부만 그린 격자를 다뤄요.', pause: 'short' },
      { target: 'li:nth-child(3)', text: '이어서, 더 보기와 피드를 봅니다.', pause: 'short' },
      { target: 'li:nth-child(4)', text: '마지막으로, 최종 과업을 풉니다.', pause: 'section' },
    ],
    'three-different-things': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 세 기법은 같은 것일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 푸는 문제가 다릅니다.', pause: 'short' },
      {
        target: 'table',
        text: '기법 표에서 사용자가 잃기 쉬운 것을 견줍니다.',
        pause: 'short',
      },
      { text: '정리하면, 저절로 받아 오지 않고 더 보기 버튼을 둡니다.', pause: 'section' },
    ],
    'rendering-window': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 전체 행 수는 누가 알릴까요?',
        pause: 'think',
      },
      { text: '작성자입니다. 행 수와 행 번호를 속성으로 줍니다.', pause: 'short' },
      {
        target: 'table',
        text: '속성 표에서 헤더 행도 센다는 점을 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '창 밖으로 나가 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 옮겨 갈 행을 먼저 그리고 초점을 옮깁니다.', pause: 'section' },
    ],
    'loading-more-and-feed': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 피드는 위젯일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 구조입니다.', pause: 'short' },
      {
        target: 'table',
        text: '키 표에서 글 사이 이동과 빠져나가는 키를 봅니다.',
        pause: 'short',
      },
      {
        target: 'ol',
        text: '실패와 취소도 해 보세요. 잠깐 멈추고 해 보셔도 좋아요.',
        pause: 'long',
      },
      { text: '정리하면, 끝나든 실패하든 바쁨 상태를 풉니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 회차를 찾아 좌석 수를 고칩니다.',
        pause: 'short',
      },
      { target: 'ol', text: '단계를 따라 한 번은 취소하고 한 번은 확정합니다.', pause: 'short' },
      { text: '직접 풀고 기록을 적어 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      {
        target: ':scope > :not([data-narration="skip"]) table',
        text: '기대 값 표와 내 기록을 견줍니다.',
        pause: 'short',
      },
      { text: '정리하면, 선택과 활성 칸과 초점은 따로 움직였습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 가상화와 무한 로딩과 피드는 다른 문제입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 전체 행 수와 행 번호는 작성자가 알립니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 옮겨 갈 대상을 먼저 그리고 초점을 옮깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 속성이 알려 줍니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '이렇게 14장, 복합 선택과 데이터 탐색이 끝났습니다.', pause: 'section' },
    ],
  },
};
