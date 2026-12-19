import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '화살표를 누르면 선택도 바뀌어야 할까요?', pause: 'think' },
      { text: '여럿을 고를 때는 그러면 안 됩니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 다중 선택 목록을 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 초점과 선택을 다른 값으로 둡니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 스페이스로 켜고 끄는 목록을 만들어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 목록이 바뀔 때의 기준을 정합니다.',
        pause: 'section',
      },
    ],
    'focus-and-selection': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 목록에는 값이 몇 개 있을까요?',
        pause: 'think',
      },
      { text: '셋입니다.', pause: 'short' },
      {
        target: 'table',
        text: '값 표에서 초점, 활성 항목, 선택을 읽는 곳이 다릅니다.',
        pause: 'short',
      },
      { text: '정리하면, 이동과 선택을 나눕니다.', pause: 'section' },
    ],
    'multi-select-contract': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 여럿을 고를 수 있다고 어떻게 알릴까요?',
        pause: 'think',
      },
      { text: '목록에 속성 하나를 둡니다.', pause: 'short' },
      { text: '고르지 않은 항목에도 선택 상태를 적어요.', pause: 'short' },
      {
        target: 'table',
        text: '키 표의 오른쪽 칸은 이 예제가 고른 정책입니다.',
        pause: 'short',
      },
      { text: '정리하면, 화살표는 이동만 하고 끝에서 멈춥니다.', pause: 'section' },
    ],
    'multi-select-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 직접 움직이고 골라 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '화살표로 움직인 다음 스페이스로 고릅니다.', pause: 'short' },
      { text: '나갔다가 돌아오고, 걸러 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 누르기도 그 항목 하나만 바꿉니다.', pause: 'section' },
    ],
    'when-the-list-changes': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 가려진 항목의 선택은 어떻게 될까요?',
        pause: 'think',
      },
      { text: '이 예제에서는 남습니다.', pause: 'short' },
      {
        target: 'table',
        text: '기준 표에서 가려진 선택은 남고, 지워진 선택은 풀립니다.',
        pause: 'short',
      },
      { text: '정리하면, 안내는 항목이 아니라 목록 밖의 글로 둡니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 초점과 선택은 다른 값입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 이동은 화살표로, 선택은 스페이스로 합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 목록이 바뀔 때의 기준을 미리 정합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 선택은 따라가지 않습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 입력 칸에 후보 목록을 붙입니다.', pause: 'section' },
    ],
  },
};
