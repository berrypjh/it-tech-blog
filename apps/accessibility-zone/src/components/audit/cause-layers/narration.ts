import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '두 버튼의 이름이 같다는 것을 확인했다면, 원인을 찾은 것일까요?',
        pause: 'think',
      },
      { text: '아직 아닙니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 원인 후보를 가설로 나눠 줄일 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 원인 후보를 여섯 계층으로 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 한 번에 변수 하나만 바꿔 줄여요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 사실과 가설, 미확인을 따로 적습니다.',
        pause: 'section',
      },
    ],
    'cause-candidates': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. B의 원인은 어느 계층에 있을까요?',
        pause: 'think',
      },
      { text: '아직 알 수 없습니다.', pause: 'short' },
      { target: 'pre', text: '첫 번째 코드 A는 이름이 비어 있는 가상 버전이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 여섯 계층의 가설과 관찰할 값, 반증 결과를 적었습니다.',
        pause: 'short',
      },
      { text: '스크린샷은 이름과 구조를 보여 주지 않아요.', pause: 'short' },
      { text: '정리하면, 가설마다 틀렸을 때 보일 것을 미리 적습니다.', pause: 'section' },
    ],
    'one-variable-at-a-time': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 두 가지를 함께 바꾸면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '어느 쪽 때문인지 알 수 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 기준 관찰에서 네이티브 대조군까지 여섯 단계예요.',
        pause: 'short',
      },
      { text: '결과 칸은 비어 있습니다. 직접 실행해 적는 칸이에요.', pause: 'short' },
      {
        target: 'aside',
        text: '이름 확인과 화면 낭독기 관찰은 서로 다른 증거입니다.',
        pause: 'short',
      },
      { text: '정리하면, 플랫폼은 다른 계층을 지운 뒤에 의심해요.', pause: 'section' },
    ],
    'facts-hypotheses-unknowns': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 코드만 읽고 무엇까지 말할 수 있을까요?',
        pause: 'think',
      },
      { text: '사실과 가설까지입니다.', pause: 'short' },
      { target: 'table', text: '표는 A, B, C의 사실과 가설, 미확인을 나눴어요.', pause: 'short' },
      { text: 'A의 가설은 강하고, B의 가설에는 조건이 붙어 있습니다.', pause: 'short' },
      { text: '정리하면, B는 탐색 방식별로 확인한 뒤에 판정해요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 가설마다 관찰할 값과 반증 결과를 적습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 한 번에 변수 하나만 바꿔요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 사실과 가설, 미확인을 다른 칸에 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 이름은 후보 하나일 뿐입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 범위입니다. 한 화면을 고치면 감사가 끝날까요?', pause: 'section' },
    ],
  },
};
