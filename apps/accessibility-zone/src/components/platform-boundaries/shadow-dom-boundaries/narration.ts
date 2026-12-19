import type { NarrationScript } from '@it-tech-blog/ui';

/** 17.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '바깥의 label이 shadow 트리 안의 입력에 닿을까요?', pause: 'think' },
      { text: '닿지 않습니다. 서로 다른 트리이기 때문이에요.', pause: 'short' },
      { text: '이 페이지를 마치면, 경계에서 끊긴 이름을 찾을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 이름과 설명을 한 트리 안에서 완결합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 바깥과 안의 activeElement를 함께 읽어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 포커스 표시를 경계마다 따로 확인합니다.',
        pause: 'section',
      },
    ],
    'tree-scope': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. Portal과 Shadow DOM은 무엇이 다를까요?',
        pause: 'think',
      },
      { text: 'Portal은 같은 문서 안이고, shadow root는 별도의 트리입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '코드에서 label과 설명은 입력과 같은 shadow 트리 안에 있어요.',
        pause: 'short',
      },
      { target: 'aside', text: 'host에는 역할이나 탭 정지를 겹쳐 두지 않습니다.', pause: 'short' },
      { text: '정리하면, id 참조는 같은 트리 안에서만 닿습니다.', pause: 'section' },
    ],
    'reference-kinds': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 경계를 넘는 방법은 하나일까요?',
        pause: 'think',
      },
      { text: '비슷해 보이는 방법이 셋 있고, 닿는 범위가 다릅니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 ElementInternals는 요소 자신의 기본 의미입니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '슬롯으로 보이는 자리와 이름의 출처는 다른 질문이에요.',
        pause: 'short',
      },
      { text: '정리하면, 세 방법을 하나로 묶어 판정하지 않습니다.', pause: 'section' },
    ],
    'shadow-practice': [
      {
        target: ':scope > h2',
        text: '자, 이제 실습입니다. 두 체크박스를 Tab으로 지나가 볼까요?',
        pause: 'think',
      },
      {
        target: 'ol',
        text: '단계마다 바깥과 안의 activeElement를 먼저 예상해 보세요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 바깥은 host를, 안쪽은 입력을 돌려줍니다.', pause: 'section' },
    ],
    'focus-and-styles': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 전역 포커스 링은 안쪽에도 닿을까요?',
        pause: 'think',
      },
      { text: '닿는다고 가정하지 않습니다. 안쪽은 브라우저 기본 링이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 상속되는 글자 색과 글꼴은 host에서 물려받습니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '이벤트의 target이 바뀌는 것과 읽기 커서는 다른 이야기입니다.',
        pause: 'short',
      },
      { text: '정리하면, 포커스 표시와 설정은 경계마다 따로 확인합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 이름과 설명과 입력을 한 트리 안에 둡니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 바깥과 안의 activeElement를 함께 읽습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 문서의 선택자 규칙은 경계를 넘지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 바깥의 label은 닿지 않습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 iframe입니다. 프레임의 제목은 누가 정할까요?', pause: 'section' },
    ],
  },
};
