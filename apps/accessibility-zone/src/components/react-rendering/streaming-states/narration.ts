import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.7 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '화면이 보이면 바로 쓸 수 있을까요?', pause: 'think' },
      { text: '보이는 것과 조작을 받는 것은 다른 시점입니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 늦는 결과의 중간 상태를 설계할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 화면이 만들어지는 세 시점을 나눕니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(2)', text: '그다음, 경계 밖과 안에 둘 것을 정해요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 운영 모드에서 도착 순서를 기록합니다.',
        pause: 'section',
      },
    ],
    'three-moments': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 서버가 보낸 HTML만으로 무엇을 할 수 있을까요?',
        pause: 'think',
      },
      { text: '읽고, 링크로 이동하고, 입력 칸에 칠 수 있습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 hydration은 클라이언트 컴포넌트의 일입니다.',
        pause: 'short',
      },
      { target: 'aside', text: '클라이언트의 타이머는 스트리밍이 아니에요.', pause: 'short' },
      { text: '정리하면, 세 시점을 따로 설계합니다.', pause: 'section' },
    ],
    'boundary-design': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 경계 밖에는 무엇을 둘까요?',
        pause: 'think',
      },
      { text: '제목과 안내와 이동 경로와 입력을 둡니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 늦게 오는 것은 결과에 따라 달라지는 것뿐입니다.',
        pause: 'short',
      },
      { target: 'pre', text: '결과는 위에서 기다리지 않고 약속째 넘겨요.', pause: 'short' },
      { target: 'aside', text: '쿼리는 요청 때 정해지는 값입니다.', pause: 'short' },
      { text: '정리하면, 늦는 결과만 경계 안에 둡니다.', pause: 'section' },
    ],
    'stream-practice': [
      {
        target: ':scope > h2',
        text: '자, 이제 직접 해 볼 차례입니다. 결과가 늦게 오면 메모는 남을까요?',
        pause: 'think',
      },
      {
        target: 'ol',
        text: '단계마다 무엇이 먼저 보이는지 예상한 뒤 눌러 보세요.',
        pause: 'short',
      },
      { text: '정리하면, 경계 밖의 입력과 초점은 그대로 남습니다.', pause: 'section' },
    ],
    'mismatch-and-record': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 서버와 브라우저가 다르게 그리면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '처리기를 붙일 요소가 서로 맞지 않게 됩니다.', pause: 'short' },
      { target: 'pre', text: '시각과 난수는 그리는 중에 만들지 않습니다.', pause: 'short' },
      { target: 'table', text: '표의 네 가지는 서로 다른 사건이라 따로 적어요.', pause: 'short' },
      { target: 'aside', text: '화면 낭독기의 결과는 직접 들어서 확인합니다.', pause: 'short' },
      { text: '정리하면, 관측되지 않은 것은 미확인으로 남깁니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 서버 HTML과 hydration과 늦은 조각을 나눕니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 늦는 결과만 경계 안에 두고 대기 문구를 줍니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 서버와 첫 클라이언트 출력을 같게 맞춥니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 시점마다 따로 설계합니다. 다음은 비동기 저장이에요.',
        pause: 'section',
      },
    ],
  },
};
