import type { NarrationScript } from '@it-tech-blog/ui';

/** 20.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: 'TypeScript 검사를 통과한 버튼에는 이름이 있을까요?', pause: 'think' },
      { text: '알 수 없습니다. 타입은 문자열인지만 봐요.', pause: 'short' },
      { text: '이 페이지를 마치면, 토글의 API와 상태 계약을 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 잘못 쓰기 어려운 API 모양을 정합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 저장 대기와 실패, 재시도의 상태 계약을 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 두 문맥에서 직접 재현합니다.',
        pause: 'section',
      },
    ],
    'api-shape': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 필수 label이면 이름 없는 버튼이 사라질까요?',
        pause: 'think',
      },
      { text: '사라지지 않습니다. 빈 문자열과 번역 누락은 타입을 통과해요.', pause: 'short' },
      {
        target: 'pre',
        text: '첫 번째 코드는 이 페이지가 제안하는 예시 API입니다.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '첫 번째 표는 prop마다 막으려는 실수를 짝지었어요.',
        pause: 'short',
      },
      { text: '나머지 속성 전개는 받지 않아 이름과 역할이 덮이지 않습니다.', pause: 'short' },
      { text: 'disabled는 초점에서 빠지고, aria-disabled는 초점에 남아요.', pause: 'short' },
      { text: '정리하면, 고른 정책과 그 이유를 문서에 적습니다.', pause: 'section' },
    ],
    'state-contract': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 저장 중에 aria-pressed는 무엇을 가리킬까요?',
        pause: 'think',
      },
      { text: '확정된 값을 가리켜요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 누름, 실패, 재시도, 성공의 여섯 단계입니다.',
        pause: 'short',
      },
      { text: '대기 중에 다시 눌러도 요청 수는 늘지 않아요.', pause: 'short' },
      { text: '모든 단계에서 S18은 그대로입니다.', pause: 'short' },
      { text: '두 번째 표는 컨트롤이 사라질 때 초점이 갈 곳을 정해요.', pause: 'short' },
      { text: '정리하면, 상태는 순서가 아니라 id를 따라갑니다.', pause: 'section' },
    ],
    'api-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 실패한 동안 다른 회차는 그대로일까요?',
        pause: 'think',
      },
      { text: '직접 확인해 봐요.', pause: 'short' },
      { text: '실습에는 개인 설정 하나와 회차 목록 두 문맥이 있습니다.', pause: 'short' },
      { text: '잠깐 멈추고 다섯 단계를 따라 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 한 항목의 실패가 다른 항목을 바꾸지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 필수 label과 제어형 prop으로 잘못된 조합을 줄입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, disabled와 aria-disabled의 정책을 문서에 적어요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 확정 상태는 성공할 때만 바뀌고 다른 항목은 그대로입니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 이름은 실행해서 확인합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 외부 컴포넌트입니다. 접근성을 지원한다는 말은 충분할까요?',
        pause: 'section',
      },
    ],
  },
};
