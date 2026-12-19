import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '컴포넌트로 옮긴 버튼은 여전히 같은 버튼일까요?', pause: 'think' },
      { text: '문서에 남은 button을 봐야 알 수 있습니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 실제 button의 계약을 확인할 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, JSX가 남기는 실제 노드를 읽습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, props 순서와 폼 소유자를 살펴봐요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 한 번에 한 동작인지 검증합니다.',
        pause: 'section',
      },
    ],
    'jsx-to-dom': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 컴포넌트 이름은 문서에 남을까요?',
        pause: 'think',
      },
      { text: '남지 않습니다. 안에서 돌려준 button만 남아요.', pause: 'short' },
      { text: 'type을 적지 않은 button은 폼 안에서 폼을 제출합니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 JSX에 적은 것과 문서에 남는 것을 짝지어 보여 줍니다.',
        pause: 'short',
      },
      { text: '속성은 실제 button에 넘겼을 때만 남습니다.', pause: 'short' },
      { text: '정리하면, 확인할 대상은 문서에 남은 요소입니다.', pause: 'section' },
    ],
    'props-order': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. props를 넘기는 순서가 왜 중요할까요?',
        pause: 'think',
      },
      { text: '같은 이름의 속성은 뒤에 적은 쪽이 이기기 때문이에요.', pause: 'short' },
      { text: '고정할 type은 전개한 props 뒤에 적습니다.', pause: 'short' },
      { text: '핸들러는 사용자의 것을 먼저 부르고 차례로 실행합니다.', pause: 'short' },
      { target: 'aside', text: 'button 안에 button을 넣는 구조는 쓰지 않습니다.', pause: 'short' },
      { text: '정리하면, 순서를 정해 두어야 한 번에 한 동작이 됩니다.', pause: 'section' },
    ],
    'ref-and-form': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 실제 button은 어떻게 읽을까요?',
        pause: 'think',
      },
      { text: 'ref로 읽습니다. React 19에서는 ref를 props로 넘겨요.', pause: 'short' },
      { text: '폼 소유자는 버튼이 속한 폼입니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 disabled인 제출 버튼은 Enter로도 제출하지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, ref와 폼 소유자와 disabled가 버튼의 계약입니다.', pause: 'section' },
    ],
    'button-practice': [
      { target: ':scope > h2', text: '자, 직접 눌러 볼까요?', pause: 'short' },
      { text: '클릭과 Enter와 Space로 버튼을 각각 눌러 보세요.', pause: 'short' },
      { text: '횟수가 하나씩만 느는지 봅니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 유효하지 않거나 마감이면 저장되지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 컴포넌트 이름이 아니라 실제 button을 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 기본 type과 props 순서와 핸들러 순서를 정합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, ref를 넘기고 유효할 때만 확정합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 계약을 지켜야 같은 버튼입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지의 질문입니다. 입력이 여럿이면 id는 어떻게 지을까요?', pause: 'section' },
    ],
  },
};
