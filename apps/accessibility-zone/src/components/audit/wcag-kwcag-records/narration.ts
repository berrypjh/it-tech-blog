import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: 'WCAG에서 미충족이면, KWCAG에서도 미충족이라고 적어도 될까요?',
        pause: 'think',
      },
      { text: '안 됩니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 판정을 문서마다 따로 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 판정어 네 가지와 기록 행을 정합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 같은 대비값을 두 문서에 따로 대조해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, EVT-17의 이름을 기준별로 기록합니다.',
        pause: 'section',
      },
    ],
    'verdict-terms': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 미실행이라고 적힌 행은 미확인일까요?',
        pause: 'think',
      },
      { text: '꼭 그렇지는 않습니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 판정 기록 한 행의 여덟 열이에요.', pause: 'short' },
      { text: '판정어는 충족, 미충족, 해당 없음, 미확인 네 가지입니다.', pause: 'short' },
      { text: '유예는 일정을 미루는 것이고 판정을 바꾸지 않아요.', pause: 'short' },
      { text: '정리하면, 미실행은 확인 행위의 상태입니다.', pause: 'section' },
    ],
    'contrast-evidence': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 확대 증거가 없으면 두 판정은 무엇일까요?',
        pause: 'think',
      },
      { text: 'WCAG는 미충족, KWCAG는 미확인입니다.', pause: 'short' },
      { target: 'table', text: '표는 확대 조건의 증거에 따른 세 경우를 견줘요.', pause: 'short' },
      { text: 'WCAG 판정은 세 경우 모두 미충족으로 같습니다.', pause: 'short' },
      {
        target: 'aside',
        text: '글자를 키워 보이는 모형은 조건의 증거가 아니에요.',
        pause: 'short',
      },
      { text: '정리하면, 두 판정이 늘 갈리는 것은 아닙니다.', pause: 'section' },
    ],
    'name-records': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 이름이 같은 B는 4.1.2 미충족일까요?',
        pause: 'think',
      },
      { text: '코드 판독의 범위에서는 충족입니다.', pause: 'short' },
      { target: 'table', text: '표는 A, B, C를 항목마다 한 행씩 기록했어요.', pause: 'short' },
      { text: 'A는 이름이 비어 있다는 증거가 있어 미충족입니다.', pause: 'short' },
      { text: 'KWCAG 행은 원문을 확인할 때까지 미확인으로 둬요.', pause: 'short' },
      { text: '정리하면, 확보한 증거는 미실행 때문에 없어지지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 판정은 문서와 항목마다 한 행입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 미실행과 예외, 유예를 구분해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 같은 값도 문서의 조건에 따라 판정이 갈립니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 따로 대조해 따로 적습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 순서입니다. 미충족이 여럿이면 무엇부터 고칠까요?', pause: 'section' },
    ],
  },
};
