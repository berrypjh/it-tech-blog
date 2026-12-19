import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '화면 낭독기로 됐다면, 확대나 음성 제어로도 된 걸까요?',
        pause: 'think',
      },
      { text: '그렇지 않습니다. 환경마다 조작하는 길이 달라요.', pause: 'short' },
      { text: '이 페이지를 마치면, 추가 조합을 한 표로 계획할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 조합을 더하는 이유를 적습니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 한 표로 계획을 써요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 실행하지 못한 조합을 정직하게 남깁니다.',
        pause: 'section',
      },
    ],
    'why-add': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 한 제품의 결과를 다른 제품에 적어도 될까요?',
        pause: 'think',
      },
      { text: '적을 수 없습니다. 실행하기 전까지는 미실행이에요.', pause: 'short' },
      { target: 'table', text: '표에서 조합을 더하는 네 가지 이유를 확인합니다.', pause: 'short' },
      { target: 'aside', text: '서로 다른 환경을 화면 낭독기 하나로 묶지 않아요.', pause: 'short' },
      { text: '정리하면, 이유를 적을 수 있을 때 조합을 더합니다.', pause: 'section' },
    ],
    'plan-table': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 계획에는 무엇을 적을까요?',
        pause: 'think',
      },
      { text: '조합마다 같은 칸으로 한 줄씩 적습니다.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지에 다녀올 때는 브라우저의 뒤로 가기를 써요.',
        pause: 'short',
      },
      { target: 'table', text: '표는 예시 계획이고, 실행한 결과가 아닙니다.', pause: 'short' },
      { text: '정리하면, 성공 조건은 실행하기 전에 적어요.', pause: 'section' },
    ],
    'five-environments': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 과업 전에 무엇부터 확인할까요?',
        pause: 'think',
      },
      { text: '들어가는 법과 끝내는 법부터 확인합니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에는 도움말에서 확인한 범위만 적었어요.',
        pause: 'short',
      },
      { text: '확인하지 못한 칸은 제품의 도움말에서 직접 찾습니다.', pause: 'short' },
      { target: 'aside', text: '이 페이지에는 설치를 흉내 낸 조작이 없어요.', pause: 'short' },
      { text: '정리하면, 환경마다 한 가지를 실제로 시도합니다.', pause: 'section' },
    ],
    'not-run-alternatives': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 기기가 없으면 무엇을 남길까요?',
        pause: 'think',
      },
      { text: '사유와 다음 시도를 적은 미실행을 남깁니다.', pause: 'short' },
      { target: 'table', text: '표에서 상황마다 남기는 것을 확인해요.', pause: 'short' },
      { target: 'pre', text: '빈 양식은 복사해서 메모에 붙여 쓸 수 있습니다.', pause: 'short' },
      { text: '정리하면, 미실행은 합격도 실패도 아니에요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 이유를 과업과 이을 수 있을 때 조합을 더합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 다른 환경의 결과로 바꿔 적지 않아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 실행하지 못한 조합은 미실행으로 남깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 따로 확인해야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 기록입니다. 읽는 말이 다르면 결함일까요?',
        pause: 'section',
      },
    ],
  },
};
