import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '미충족이 세 건이면, 많이 보이는 것부터 고치면 될까요?',
        pause: 'think',
      },
      { text: '그것만으로는 충분하지 않습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 조치 순서와 그 근거를 적을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 세 발견을 같은 열로 견줍니다.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 심각도와 조치 순서를 다른 열로 둬요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 대안이 사라질 때 순서를 다시 정합니다.',
        pause: 'section',
      },
    ],
    'three-findings': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 가장 넓게 퍼진 것을 먼저 고쳐야 할까요?',
        pause: 'think',
      },
      { text: '아닙니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 가상의 발견 세 건이에요.', pause: 'short' },
      { text: '두 번째 표는 과업, 영향, 빈도, 범위, 대안을 같은 열로 견줍니다.', pause: 'short' },
      { target: 'aside', text: '빈도를 모른다는 것은 0이 아니에요.', pause: 'short' },
      { text: '정리하면, 대안이 없고 손실이 큰 것이 먼저입니다.', pause: 'section' },
    ],
    'separate-columns': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 수준이 높으면 순서도 앞설까요?',
        pause: 'think',
      },
      { text: '순서는 수준 열에서 나오지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 심각도, 순서와 근거, 수준, 비용을 따로 적었어요.',
        pause: 'short',
      },
      { text: '숫자를 더한 합계는 근거를 가립니다.', pause: 'short' },
      { text: '정리하면, 유예해도 실패 증거와 판정은 그대로 둬요.', pause: 'section' },
    ],
    'when-the-alternative-disappears': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 대안이 없어지면 순서는 그대로일까요?',
        pause: 'think',
      },
      { text: '그대로가 아닙니다.', pause: 'short' },
      { text: '첫 번째 풀이는 대안이 남아 있을 때의 순서예요.', pause: 'short' },
      { text: '두 번째 풀이에서는 F-01을 미룰 수 없게 됩니다.', pause: 'short' },
      { target: 'table', text: '표는 두 풀이의 순서를 나란히 견줘요.', pause: 'short' },
      { text: '정리하면, 조건이 바뀌면 순서를 다시 정하고 기록합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 빈도 미상은 0이 아닙니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 심각도와 순서, 수준, 비용은 다른 열이에요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 대안이 사라지면 순서를 다시 정합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 과업과 대안부터 봅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 보고입니다. 고쳤다는 말만으로 충분할까요?', pause: 'section' },
    ],
  },
};
