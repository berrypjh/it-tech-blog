import type { NarrationScript } from '@it-tech-blog/ui';

/** 20.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '토큰 이름이 primary이면 대비도 충분할까요?', pause: 'think' },
      { text: '이름은 아무것도 보장하지 않습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 토큰을 목적에서 검사까지 추적할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 토큰 한 행에 다섯 가지를 적습니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(2)', text: '그다음, 기준의 범위와 등급을 나눠요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 실제 조합에서 확인할 것을 고릅니다.',
        pause: 'section',
      },
    ],
    'token-trace': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 포커스 색 토큰은 두 테마에서 같은 값일까요?',
        pause: 'think',
      },
      { text: '다릅니다. 같은 이름이 테마마다 다른 값을 가리켜요.', pause: 'short' },
      {
        target: 'pre',
        text: '코드는 이 존의 전역 포커스, 글자 크기, 모션 규칙입니다.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표는 색, 타이포그래피, 포커스, 모션, 목표 크기 다섯 행이에요.',
        pause: 'short',
      },
      { text: '목표 크기 행에는 토큰이 없다고 그대로 적었습니다.', pause: 'short' },
      { text: '정리하면, 대비는 테마마다 따로 확인해요.', pause: 'section' },
    ],
    'criteria-scope': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 포커스 표시의 2픽셀은 AA 기준일까요?',
        pause: 'think',
      },
      { text: '아닙니다. AAA인 2.4.13의 내용이에요.', pause: 'short' },
      { target: 'table', text: '표는 여덟 기준의 등급과 요구, 예외를 나눴습니다.', pause: 'short' },
      { text: '목표 크기는 AA가 24픽셀, AAA가 44픽셀이에요.', pause: 'short' },
      {
        target: 'aside',
        text: '설정을 제공한다는 말은 기준을 충족한다는 말이 아닙니다.',
        pause: 'short',
      },
      { text: '정리하면, 숫자마다 기준과 등급을 함께 적어요.', pause: 'section' },
    ],
    'real-combinations': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 토큰이 맞으면 화면도 맞을까요?',
        pause: 'think',
      },
      { text: '조합해 봐야 압니다.', pause: 'short' },
      { text: '예시는 이 페이지에 적용된 설정을 그대로 따라요.', pause: 'short' },
      { target: 'table', text: '표는 확인할 조합 일곱 가지와 방법입니다.', pause: 'short' },
      { text: '마지막 칸은 비어 있어요. 직접 확인해 적는 칸입니다.', pause: 'short' },
      { text: '정리하면, 확인하지 않은 조합은 미실행으로 적어요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 토큰 이름은 대비를 보장하지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, AA 기준과 AAA 기준을 섞지 않아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 제품 결정과 기준 충족을 구분합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 실제 배경 위에서 재야 압니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 컴포넌트 API입니다. 타입 검사를 통과하면 이름이 있을까요?',
        pause: 'section',
      },
    ],
  },
};
