import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '클릭 검사가 통과하면 키보드로도 될까요?', pause: 'think' },
      { text: '클릭 검사는 그것을 말해 주지 않습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 토글의 행동 검사를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 역할과 이름으로 버튼을 찾고 상태를 읽습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 키와 클릭마다 한 번씩만 바뀌는지 검사해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 같은 경로를 직접 따라가 확인합니다.',
        pause: 'section',
      },
    ],
    'locate-and-assert': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 이름이 없으면 검사는 어디서 멈출까요?',
        pause: 'think',
      },
      { text: '버튼을 찾는 단계에서 멈춰요.', pause: 'short' },
      {
        target: 'pre',
        text: '첫 번째 코드는 역할과 이름, aria-pressed, 상태 문구를 차례로 읽습니다.',
        pause: 'short',
      },
      { text: '고친 버튼은 네이티브 button의 click 한 경로로 상태를 바꿔요.', pause: 'short' },
      { target: 'aside', text: '토글 버튼의 이름은 상태에 따라 바뀌지 않습니다.', pause: 'short' },
      { text: '정리하면, 같은 이름으로 찾고 상태는 따로 읽습니다.', pause: 'section' },
    ],
    'key-path': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 기대값은 어디에서 올까요?',
        pause: 'think',
      },
      { text: '구현에서 계산하지 않고 손으로 정합니다.', pause: 'short' },
      {
        target: 'table',
        text: '기대 경로 표는 일곱 단계의 상태와 횟수, 초점을 적었어요.',
        pause: 'short',
      },
      { text: 'Enter 뒤에는 한 번, Space 뒤에는 두 번, 클릭 뒤에는 세 번입니다.', pause: 'short' },
      { text: '결함 B는 이름이 있어 앞 단계는 만족하고 Enter에서 어긋나요.', pause: 'short' },
      { text: '흔한 오판 표는 검사가 증명하지 않는 것을 짝지었습니다.', pause: 'short' },
      { text: '정리하면, 스냅숏은 보조 증거이고 초점과 발화를 증명하지 않아요.', pause: 'section' },
    ],
    'path-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 직접 해 보면 같은 값이 나올까요?',
        pause: 'think',
      },
      { text: '기대표와 견주는 것은 여러분의 몫이에요.', pause: 'short' },
      { text: '잠깐 멈추고 다섯 단계를 따라 해 보셔도 좋아요.', pause: 'long' },
      { text: '전환 횟수는 DOM이 아니라 컴포넌트 안의 카운터입니다.', pause: 'short' },
      { text: '정리하면, 본 것을 단계와 출처와 함께 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 역할과 이름으로 찾고 같은 이름으로 두 상태를 읽습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 키와 클릭을 각각 구동하고 Tab으로 실제로 도달해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 스냅숏은 초점과 발화, 과업 완료를 증명하지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 키보드는 따로 검사해야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 Storybook입니다. 스토리가 통과하면 화면도 괜찮을까요?', pause: 'section' },
    ],
  },
};
