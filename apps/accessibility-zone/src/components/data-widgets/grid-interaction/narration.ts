import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '편집 중에 누른 화살표는 누구의 것일까요?', pause: 'think' },
      { text: '입력 칸의 것입니다. 격자가 가져가면 안 됩니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 작은 편집 격자를 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 탭 정지를 하나로 둡니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 편집에 들어가고 나오는 키를 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 고정 아이디로 행을 따라갑니다.',
        pause: 'section',
      },
    ],
    'one-tab-stop': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 탭은 격자에 몇 번 멈출까요?',
        pause: 'think',
      },
      { text: '한 번입니다.', pause: 'short' },
      {
        target: 'table',
        text: '초점 표에서 글자만 있는 칸은 칸 자체가 초점을 받습니다.',
        pause: 'short',
      },
      { text: '정리하면, 활성 셀은 선택이 아닙니다.', pause: 'section' },
    ],
    'grid-keys': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 이동과 편집은 어떻게 나눌까요?',
        pause: 'think',
      },
      { text: '들어가는 키와 나오는 키를 정합니다.', pause: 'short' },
      {
        target: 'table',
        text: '키 표에서 엔터와 에프 투로 들어가고, 이스케이프로 되돌립니다.',
        pause: 'short',
      },
      { text: '정리하면, 잘못된 값은 확정하지 않고 이유를 알립니다.', pause: 'section' },
    ],
    'grid-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 직접 옮기고 고쳐 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '좌석 칸까지 가서 편집하고 되돌립니다.', pause: 'short' },
      { text: '그다음 정렬하고 지워 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 좁은 화면에서는 실제로 확인합니다.', pause: 'section' },
    ],
    'sort-selection-and-ids': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 정렬하면 활성 셀은 어디로 갈까요?',
        pause: 'think',
      },
      { text: '같은 회차를 따라갑니다.', pause: 'short' },
      {
        target: 'table',
        text: '처리 표에서 행은 위치가 아니라 아이디로 기억합니다.',
        pause: 'short',
      },
      { text: '정리하면, 정렬 상태는 헤더 하나에만 둡니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 활성 셀 하나만 탭 순서에 둡니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 편집 중에는 격자가 키를 맡지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 정렬 상태는 정렬된 헤더에만 둡니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 입력 칸의 것입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 계층을 펼치고 접습니다.', pause: 'section' },
    ],
  },
};
