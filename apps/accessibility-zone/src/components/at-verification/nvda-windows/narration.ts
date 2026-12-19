import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: 'NVDA를 켠 뒤 누른 키는 어디로 전달될까요?', pause: 'think' },
      { text: '지금 모드에 따라 문서로도, 컨트롤로도 갑니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 키가 간 곳과 의미를 나눠 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 시작과 말 멈추기와 종료를 확인합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 탐색 모드와 포커스 모드를 구분해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 세 과업을 하고 사례를 가릅니다.',
        pause: 'section',
      },
    ],
    'start-stop-restore': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 말을 바로 멈추려면 무엇을 누를까요?',
        pause: 'think',
      },
      { text: 'Ctrl을 누릅니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 시작과 위치 다시 듣기와 종료의 조작을 확인해요.',
        pause: 'short',
      },
      { text: 'NVDA 키와 키보드 배열은 따로 정해집니다.', pause: 'short' },
      { target: 'aside', text: '기대와 다를 때 같은 키를 거듭 누르지 않습니다.', pause: 'short' },
      { text: '정리하면, 바꾸기 전의 설정 값을 먼저 적습니다.', pause: 'section' },
    ],
    'modes-and-keys': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. H를 누르면 글자가 입력될까요?',
        pause: 'think',
      },
      { text: '탐색 모드에서는 다음 제목으로 갑니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 같은 키가 두 모드에서 하는 일을 견주어 보세요.',
        pause: 'short',
      },
      { text: 'NVDA+Space로 두 모드를 직접 오갈 수 있어요.', pause: 'short' },
      { text: '정리하면, 모드와 관련 설정을 환경표에 적습니다.', pause: 'section' },
    ],
    'task-route': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 과업에서 무엇을 기록할까요?',
        pause: 'think',
      },
      { text: '이름과 역할과 상태를 알 수 있었는지를 기록합니다.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지에 다녀올 때는 브라우저의 뒤로 가기를 써요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 배송 메모, 오류 요약, 콤보박스 순서로 진행합니다.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 다녀온 뒤의 위치와 모드도 적습니다.', pause: 'section' },
    ],
    'reading-cases': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 같은 실패는 원인도 같을까요?',
        pause: 'think',
      },
      { text: '같지 않습니다. 원인이 있는 층이 다를 수 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 키가 전달되지 않은 사례와 의미가 구별되지 않은 사례를 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '브라우저를 비교할 때는 브라우저만 바꿔요.', pause: 'short' },
      { target: 'aside', text: '고정 문장을 기대값으로 두지 않습니다.', pause: 'short' },
      { text: '정리하면, 키가 컨트롤까지 갔는지를 먼저 가립니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 과업 전에 시작과 중단과 종료를 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 탐색 모드와 포커스 모드에 따라 키가 가는 곳이 달라요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 실패는 키가 갔는지부터 가립니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 모드에 따라 다릅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 VoiceOver입니다. 읽는 위치와 초점은 같은 곳일까요?', pause: 'section' },
    ],
  },
};
