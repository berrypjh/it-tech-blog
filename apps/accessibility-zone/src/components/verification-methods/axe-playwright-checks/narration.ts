import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '검사 결과의 위반 목록이 비어 있으면 통과일까요?', pause: 'think' },
      { text: '아닐 수 있습니다. 검사할 대상이 없었을 수도 있어요.', pause: 'short' },
      { text: '이 페이지를 마치면, 상태마다 규칙 검사를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 이 저장소의 API로 한 규칙을 한 대상에 돌립니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(3)', text: '그다음, 결과의 네 배열을 읽어요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 상태가 바뀐 뒤 다시 검사합니다.',
        pause: 'section',
      },
    ],
    'repo-api': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 공식 예제를 그대로 붙이면 돌아갈까요?',
        pause: 'think',
      },
      {
        text: '돌아가지 않습니다. 이 저장소의 패키지는 이름이 비슷한 다른 패키지예요.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '첫 번째 코드는 axe를 문서에 넣고, 버튼 하나에 이름 규칙을 돌립니다.',
        pause: 'short',
      },
      { text: '빈 위반 목록으로 끝내지 않고, 그 버튼이 평가됐는지 확인해요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 주입, 실행, 결과 해석의 세 단계를 정리합니다.',
        pause: 'short',
      },
      { text: '정리하면, 규칙 하나의 통과는 그 규칙에 대한 답입니다.', pause: 'section' },
    ],
    'four-arrays': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 결과에는 무엇이 들어 있을까요?',
        pause: 'think',
      },
      { text: '배열이 네 개 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 위반, 통과, 검토 필요, 해당 없음의 뜻을 적었습니다.',
        pause: 'short',
      },
      { text: '검토 필요는 통과도 위반도 아니에요.', pause: 'short' },
      { text: '그래서 통과 조건은 미리 정한 대상과 상태에 둡니다.', pause: 'short' },
      { text: '두 번째 표는 기록에 남길 최소 근거이고, 범위와 규칙부터 적어요.', pause: 'short' },
      { text: '세 번째 표는 검사 오류와 미실행, 대상 없음을 구분합니다.', pause: 'short' },
      { text: '정리하면, 네 배열은 도구의 결과이고 판정이 아닙니다.', pause: 'section' },
    ],
    'state-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 한 번 검사하면 충분할까요?',
        pause: 'think',
      },
      { text: '충분하지 않습니다. 검사는 부른 순간의 문서만 봐요.', pause: 'short' },
      {
        target: 'pre',
        text: '코드는 보이는 결과를 기다린 뒤 두 번째 상태를 다시 검사합니다.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 버튼을 눌러 값을 비교해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 상태가 바뀌는 화면은 상태마다 검사합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 설치된 패키지의 API로 쓰고 문서마다 주입합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 빈 위반 목록만으로 통과라고 적지 않아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 상태마다 다시 검사하고 범위와 대상을 기록합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 대상이 평가됐는지 봐야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 행동입니다. 클릭 검사가 통과하면 키보드도 될까요?', pause: 'section' },
    ],
  },
};
