import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '구별하기 어렵다는 제보 한 줄로 고칠 곳을 알 수 있을까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 조건이 빠져 있어요.', pause: 'short' },
      { text: '이 페이지를 마치면, 제보를 재현 기록으로 바꿀 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 제보에서 빠진 정보를 찾습니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 기대와 실제를 나눠 재현 기록을 써요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 너무 줄인 재현과 재현 안 됨을 다룹니다.',
        pause: 'section',
      },
    ],
    'missing-information': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 이 한 줄에서 빠진 정보는 몇 가지일까요?',
        pause: 'think',
      },
      { text: '다섯 가지가 빠져 있거나 불분명합니다.', pause: 'short' },
      { target: 'aside', text: 'EVT-17은 가상의 버전에 들어온 가상의 제보예요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 필요한 정보 여섯 가지가 제보에 있는지를 봅니다.',
        pause: 'short',
      },
      { text: '빠진 정보는 추측으로 채우지 않아요.', pause: 'short' },
      { text: '정리하면, 이름과 연락처, 진단명은 적지 않습니다.', pause: 'section' },
    ],
    'reproduction-record': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 제보와 직접 관찰은 같은 무게일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 출처가 달라요.', pause: 'short' },
      {
        target: 'pre',
        text: '빈 재현 기록은 열한 칸입니다. 먼저 직접 채워 보세요.',
        pause: 'long',
      },
      {
        target: 'table',
        text: '채운 예의 값은 모두 교육용으로 정한 가상의 값이에요.',
        pause: 'short',
      },
      { text: '실제 관찰 칸은 제보, 코드 판독, 직접 관찰을 나눠 적습니다.', pause: 'short' },
      { text: '정리하면, 처음 실패한 단계는 대상을 고르는 2단계예요.', pause: 'section' },
    ],
    'too-minimal-and-not-reproduced': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 행을 하나로 줄여도 재현될까요?',
        pause: 'think',
      },
      { text: '재현되지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 행 하나, 행 둘, 저장 실패를 더한 구성을 견줘요.',
        pause: 'short',
      },
      { text: '최소 재현은 문제가 남아 있는 가장 작은 구성입니다.', pause: 'short' },
      {
        target: 'aside:last-of-type',
        text: '재현 안 됨은 그 환경의 기록이지 기각이 아니에요.',
        pause: 'short',
      },
      { text: '정리하면, 시도하지 않은 조건을 미확인으로 남깁니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 기대와 실제를 나누고 관찰마다 출처를 붙입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 처음 실패한 단계를 찾아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 문제가 남는 가장 작은 구성으로 재현합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 조건을 채워야 압니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 원인입니다. 이름이 같으면 원인도 이름일까요?', pause: 'section' },
    ],
  },
};
