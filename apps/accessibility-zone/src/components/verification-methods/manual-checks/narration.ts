import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '창을 320픽셀로 좁히면 400% 확대를 점검한 걸까요?', pause: 'think' },
      { text: '폭은 같지만 같은 점검이 아닙니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 수동 점검표를 쓰고 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 글자 확대와 리플로, 창 줄이기를 구분합니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(3)', text: '그다음, 음소거 버튼을 점검표로 봐요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 본 것과 하지 않은 것을 나눠 기록합니다.',
        pause: 'section',
      },
    ],
    'text-zoom-reflow': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 키운다는 말은 한 가지일까요?',
        pause: 'think',
      },
      { text: '세 가지가 섞여 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 글자 200%, 400% 확대, 폭만 줄이기를 견줍니다.',
        pause: 'short',
      },
      { text: '실제로 확대하면 높이도 함께 줄어들어요.', pause: 'short' },
      { text: '그래서 창만 좁히면 머리말이 내용을 가리는 문제가 안 보입니다.', pause: 'short' },
      {
        target: 'aside',
        text: '표나 지도처럼 두 방향 배치가 필요한 부분은 예외일 수 있어요.',
        pause: 'short',
      },
      { text: '정리하면, 창 줄이기는 확대 점검을 대신하지 않습니다.', pause: 'section' },
    ],
    'manual-checklist': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 버튼 하나에서 무엇을 봐야 할까요?',
        pause: 'think',
      },
      { text: '점검표는 열 가지를 적었어요.', pause: 'short' },
      {
        target: 'table',
        text: '줄마다 시작 상태와 조작, 볼 곳, 기대, 반례, 복구가 있습니다.',
        pause: 'short',
      },
      { text: '대비는 두 테마와 두 상태에서 실제 색으로 봐요.', pause: 'short' },
      { text: '터치는 실제 기기에서 누른 채 밖으로 끌고 뗍니다.', pause: 'short' },
      { text: '이름이 뜻이 통하는지는 사람이 판단해요.', pause: 'short' },
      { text: '잠깐 멈추고 한 줄을 골라 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 마지막 칸은 직접 본 뒤에 채웁니다.', pause: 'section' },
    ],
    'record-template': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 본 것은 어떻게 남길까요?',
        pause: 'think',
      },
      { text: '환경과 조작, 본 곳을 함께 적습니다.', pause: 'short' },
      { target: 'pre', text: '빈 양식은 복사해서 메모에 붙여 쓸 수 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 에뮬레이션과 측정하지 않은 대비, 미실행을 적는 법입니다.',
        pause: 'short',
      },
      { text: '정리하면, 보지 않은 값은 만들지 않아요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 글자 확대와 리플로는 다른 점검이고 창 줄이기는 편의 수단입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 대비와 터치는 실제 화면과 기기에서 본 값으로 적어요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 하지 않은 점검은 사유와 함께 미실행으로 남깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 높이가 달라 같은 점검이 아닙니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 판정입니다. 유예한 결함은 통과일까요?', pause: 'section' },
    ],
  },
};
