import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '목록에서 고르는 컨트롤은 무엇으로 만들까요?', pause: 'think' },
      { text: '네이티브 select로 충분한지부터 봅니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 요구에 맞는 컨트롤을 고를 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 네이티브 select로 완성합니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 세 컨트롤을 네 질문으로 견줘요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 헷갈리기 쉬운 두 가지를 구분합니다.',
        pause: 'section',
      },
    ],
    'native-select-first': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 값이 다섯 개면 무엇을 쓸까요?',
        pause: 'think',
      },
      { text: 'label과 select면 됩니다.', pause: 'short' },
      { target: 'ol', text: '화살표와 글자 키로 값을 바꿔 봅니다.', pause: 'short' },
      { text: '페이지가 더한 키 처리는 없어요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 기기마다 다른 모양은 고칠 대상이 아닙니다.', pause: 'section' },
    ],
    'three-variations': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 요구가 바뀌면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '고르는 컨트롤도 바뀝니다.', pause: 'short' },
      {
        target: 'table',
        text: '선택 표에서 아래로 갈수록 만들고 검증할 것이 늘어납니다.',
        pause: 'short',
      },
      { text: '정리하면, 위 칸으로 풀리는 요구를 아래 칸으로 만들지 않습니다.', pause: 'section' },
    ],
    'inside-an-option': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 항목 안에 버튼을 넣어도 될까요?',
        pause: 'think',
      },
      { text: '안 됩니다. 항목은 이름과 선택 상태만 전해요.', pause: 'short' },
      { text: '정리하면, 조작은 목록 밖에 두거나 다른 구조를 고릅니다.', pause: 'section' },
    ],
    'two-autocompletes': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 두 속성은 같은 것일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 이름만 비슷해요.', pause: 'short' },
      {
        target: 'table',
        text: '속성 표에서 하나는 필드의 목적을, 하나는 제안 방식을 알립니다.',
        pause: 'short',
      },
      { text: '정리하면, 하나가 다른 하나를 대신하지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 값이 적고 정해져 있으면 select를 씁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 편집과 확정 방식으로 컨트롤을 견줍니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 항목 안에는 조작 요소를 넣지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, select부터 검토합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 초점과 선택이 왜 따로인지 봅니다.', pause: 'section' },
    ],
  },
};
