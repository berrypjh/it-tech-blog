import type { NarrationScript } from '@it-tech-blog/ui';

/** 15.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '창을 좁혀서 확인하면 모바일을 확인한 걸까요?', pause: 'think' },
      { text: '아닙니다. 배치만 확인한 거예요.', pause: 'short' },
      { text: '이 페이지를 마치면, 확인한 범위를 나눠 적을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 네 가지 말을 서로 다른 축으로 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 같은 과업을 네 환경에 대입해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 확인한 범위를 기록합니다.',
        pause: 'section',
      },
    ],
    'responsive-is-not-mobile': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 반응형이면 모바일일까요?',
        pause: 'think',
      },
      { text: '그렇지 않아요. 반응형은 배치를 바꾸는 설계 특성입니다.', pause: 'short' },
      {
        target: 'table',
        text: '네 가지 말의 표에서 모바일 웹은 기기와 입력을 가리킵니다.',
        pause: 'short',
      },
      { text: '네이티브 화면에는 DOM이 없어요.', pause: 'short' },
      {
        target: 'aside',
        text: '그래서 창을 줄인 결과로 네이티브 지원을 적지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 반응형과 모바일은 서로 다른 축입니다.', pause: 'section' },
    ],
    'four-environments': [
      { target: ':scope > h2', text: '자, 같은 과업을 네 환경에 넣어 볼게요.', pause: 'short' },
      {
        target: 'table',
        text: '비교 표에서 좁힌 데스크톱 창은 마우스와 키보드로 조작합니다.',
        pause: 'short',
      },
      { text: '그 줄은 터치와 가상 키보드를 확인해 주지 않아요.', pause: 'short' },
      { text: '실제 기기의 결과도 그 기기와 브라우저까지만 말해 줍니다.', pause: 'short' },
      { text: '정리하면, 확인한 줄과 입력을 함께 적습니다.', pause: 'section' },
    ],
    'recording-the-scope': [
      { target: ':scope > h2', text: '자, 확인한 범위를 적어 볼까요?', pause: 'short' },
      { text: '두 장면에 여섯 칸씩 채웁니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 미검증 칸은 비워 두지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 반응형은 설계 특성이고 모바일과 겹칠 수 있습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 환경마다 렌더러와 입력과 보조기술이 다릅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 기록에는 확인한 것과 미검증을 함께 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 배치만 확인한 것입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음 페이지에서는, 손가락이 누를 자리가 얼마나 커야 하는지 봅니다.',
        pause: 'section',
      },
    ],
  },
};
