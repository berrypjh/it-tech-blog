import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '자동 검사가 모두 통과했는데 제보가 들어오면, 어느 검사가 틀린 걸까요?',
        pause: 'think',
      },
      { text: '틀린 검사는 없을 수 있습니다. 검사마다 묻는 질문이 달라요.', pause: 'short' },
      { text: '이 페이지를 마치면, 검사마다 놓치는 범위를 말할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 여섯 가지 검사 방법을 견줍니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 검사를 두 차원으로 나누고 적용된 규칙을 확인해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 두 결함을 어느 도구가 놓칠지 예상합니다.',
        pause: 'section',
      },
    ],
    'one-report': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 제보 하나를 확인하는 방법은 몇 가지일까요?',
        pause: 'think',
      },
      { text: '여섯 가지로 나눌 수 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 방법마다 묻는 것과 찾는 실패, 놓치는 실패를 견줍니다.',
        pause: 'short',
      },
      {
        target: 'tbody tr:nth-child(1)',
        text: '정적 검사는 켜 둔 규칙의 패턴만 찾고, 눌렀을 때의 동작은 놓쳐요.',
        pause: 'short',
      },
      {
        target: 'tbody tr:nth-child(3)',
        text: '실제 브라우저의 검사는 상태가 바뀌지 않는 실패를 찾습니다.',
        pause: 'short',
      },
      {
        target: 'tbody tr:nth-child(6)',
        text: '당사자 평가는 실제 사용자가 과업을 혼자 끝내는지 봅니다.',
        pause: 'short',
      },
      { target: 'aside', text: '검사하지 않은 범위는 통과가 아니라 미확인이에요.', pause: 'short' },
      { text: '정리하면, 통과는 질문 하나에 대한 답입니다.', pause: 'section' },
    ],
    'two-dimensions': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. DOM을 읽으면 실제 브라우저에서 돈 걸까요?',
        pause: 'think',
      },
      { text: '아닙니다. 두 가지는 서로 독립인 차원이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 모의 DOM의 테스트와 실제 브라우저의 검사가 다른 칸에 있습니다.',
        pause: 'short',
      },
      { text: '설치된 플러그인의 규칙이 모두 켜져 있는 것도 아니에요.', pause: 'short' },
      {
        text: '이 저장소에서는 조작 요소의 이름을 보는 규칙이 켜져 있지 않습니다.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '첫 번째 코드는 한 파일에 적용된 규칙을 출력하는 명령이에요.',
        pause: 'short',
      },
      { text: 'smoke 검사는 응답과 첫 번째 h1만 확인합니다.', pause: 'short' },
      { text: '정리하면, 단언이 실제로 견주는 것부터 읽습니다.', pause: 'section' },
    ],
    'predict-misses': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 두 결함을 어느 검사가 놓칠까요?',
        pause: 'think',
      },
      { text: 'A는 이름이 없는 버튼이고, B는 눌러도 바뀌지 않는 버튼이에요.', pause: 'short' },
      { text: '잠깐 멈추고 네 가지 검사의 결과를 예상해 보셔도 좋아요.', pause: 'long' },
      {
        target: 'details',
        text: '풀이의 표는 교육용 예상이고, 실행해서 얻은 결과가 아닙니다.',
        pause: 'short',
      },
      { text: '이름 규칙은 A를 찾고 B를 놓쳐요.', pause: 'short' },
      { text: '정리하면, 바뀌지 않는 버튼은 행동으로만 드러납니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 검사 방법마다 묻는 질문이 다릅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, DOM을 읽는지와 실제 브라우저인지를 따로 봐요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 바뀌지 않는 버튼은 행동으로만 드러납니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 틀린 검사는 없을 수 있습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 axe입니다. 검사 결과의 빈 목록은 통과일까요?', pause: 'section' },
    ],
  },
};
