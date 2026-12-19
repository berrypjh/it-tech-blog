import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.6 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '두 조합이 같은 버튼을 다른 순서로 읽으면 결함일까요?',
        pause: 'think',
      },
      { text: '과업이 끝났고 뜻이 전해졌다면 표현의 차이입니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 두 조건의 결함 보고서를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 기록을 세 축으로 나눠 적습니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 가상 사례 다섯 개를 분류해요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 두 조건의 증거로 보고서를 씁니다.',
        pause: 'section',
      },
    ],
    'difference-axes': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 다르다는 말 하나로 충분할까요?',
        pause: 'think',
      },
      { text: '충분하지 않습니다. 그래서 세 축으로 나눠요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 실행 근거와 과업 결과와 차이의 값을 확인합니다.',
        pause: 'short',
      },
      { text: '세 축은 서로 독립이에요.', pause: 'short' },
      { target: 'aside', text: '원인은 관찰이 아니라 가설로 적습니다.', pause: 'short' },
      { text: '정리하면, 견주기 전에 출발 상태부터 맞춥니다.', pause: 'section' },
    ],
    'fixed-cases': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 차이가 없으면 문제도 없을까요?',
        pause: 'think',
      },
      { text: '그렇지 않습니다. 두 조건이 똑같이 실패할 수 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '표의 사례는 모두 가상이고, 실제 제품의 결과가 아닙니다.',
        pause: 'short',
      },
      { text: '정보가 빠진 제보도 지우지 않고 보존해요.', pause: 'short' },
      { text: '정리하면, 사례마다 세 축의 값을 따로 정합니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 한쪽 조건만 해 봤다면 어떻게 적을까요?',
        pause: 'think',
      },
      { text: '해 본 쪽만 관찰로 적고, 다른 쪽은 미실행으로 남깁니다.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지로 가면 양식에 적은 내용이 사라져요.',
        pause: 'short',
      },
      { target: 'ol', text: '과업을 고르고, 기록하고, 돌아와서 정리합니다.', pause: 'short' },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 본 것과 하지 않은 것을 섞지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 기록은 세 축으로 나눠 적습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 문구만으로 결함을 등록하지 않아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 제보와 미실행을 그대로 남깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 표현의 차이일 수 있습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 검사입니다. 모두 통과했는데 제보가 오면 어느 검사가 틀렸을까요?',
        pause: 'section',
      },
    ],
  },
};
