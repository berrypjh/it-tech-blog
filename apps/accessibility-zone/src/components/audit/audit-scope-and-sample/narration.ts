import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '제보가 들어온 화면 하나를 고치면, 감사가 끝날까요?', pause: 'think' },
      { text: '끝나지 않습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 감사 범위와 표본을 근거 있게 정할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 방법론과 기준, 인증을 구분합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 다섯 단계로 범위와 기준선을 적어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 표본을 열 개에서 열네 개까지 고릅니다.',
        pause: 'section',
      },
    ],
    'methodology-not-criteria': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 이 방법론을 따르면 적합이라고 쓸 수 있을까요?',
        pause: 'think',
      },
      { text: '그것만으로는 쓸 수 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 WCAG 2.2와 WCAG-EM, 인증 제도의 자리를 나눠요.',
        pause: 'short',
      },
      { text: 'WCAG-EM은 요구사항을 더하지 않는 평가 방법론입니다.', pause: 'short' },
      { target: 'aside', text: '뷰가 몇 개뿐이라면 표본 없이 전부 평가해요.', pause: 'short' },
      { text: '정리하면, 표본의 결과는 표본에 대한 결과입니다.', pause: 'section' },
    ],
    'five-steps': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 범위에서 빼면 그 과정은 통과일까요?',
        pause: 'think',
      },
      { text: '아닙니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 범위, 탐색, 표본, 평가, 보고의 다섯 단계예요.',
        pause: 'short',
      },
      {
        text: '두 번째 표는 포함과 제외, 목표 수준, 기준선을 적은 범위 기록입니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '결제 단계를 평가하지 않았다면 과정을 통과로 적지 않아요.',
        pause: 'short',
      },
      { text: '정리하면, 제외한 것과 그 사유를 보고에 남깁니다.', pause: 'section' },
    ],
    'sample-selection': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 구조화 표본이 열 개면 최종 표본은 열한 개일까요?',
        pause: 'think',
      },
      { text: '열네 개입니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 뷰 열네 개와 고른 근거예요.', pause: 'short' },
      { text: '무작위 표본은 구조화 표본의 10퍼센트, 여기서는 한 개입니다.', pause: 'short' },
      { text: 'V11이 신청 과정의 한 단계라서 나머지 세 단계를 넣어요.', pause: 'short' },
      { text: '잠깐 멈추고 실습에서 세 단계를 차례로 골라 보셔도 좋습니다.', pause: 'long' },
      { text: '정리하면, 표본의 수는 적합률이 아니에요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, WCAG-EM은 방법론이고 인증이 아닙니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 과정의 일부가 들어오면 과정 전체를 넣어요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 새 유형이 나오면 3단계로 돌아갑니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 범위와 표본을 정해 더 봅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 판정입니다. 한 문서의 판정을 다른 문서에 옮겨도 될까요?', pause: 'section' },
    ],
  },
};
