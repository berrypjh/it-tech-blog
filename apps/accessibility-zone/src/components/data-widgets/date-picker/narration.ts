import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.7 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '날짜를 고르려면 꼭 달력을 열어야 할까요?', pause: 'think' },
      { text: '아닙니다. 직접 입력으로 끝낼 수 있어야 합니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 날짜 칸과 달력을 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 입력 칸에 형식과 오류를 잇습니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(2)', text: '그다음, 달력에서 날짜를 옮겨요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 월말과 윤년과 시간대를 다룹니다.',
        pause: 'section',
      },
    ],
    'direct-entry-first': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 무엇부터 검토할까요?',
        pause: 'think',
      },
      { text: '네이티브 날짜 입력입니다.', pause: 'short' },
      {
        target: 'table',
        text: '비교 표에서 형식을 바꿀 수 없다는 비용을 봅니다.',
        pause: 'short',
      },
      { text: '네이티브 입력을 직접 써 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 검사는 칸을 떠날 때 하고 초점은 옮기지 않습니다.', pause: 'section' },
    ],
    'calendar-contract': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 달력은 새로운 부품일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 대화상자 안의 격자입니다.', pause: 'short' },
      {
        target: 'table',
        text: '날짜 표에서 탐색 날짜, 선택한 날짜, 오늘은 속성이 다릅니다.',
        pause: 'short',
      },
      { text: '칸마다 완전한 날짜를 이름으로 줘요.', pause: 'short' },
      { text: '정리하면, 탭은 날짜 칸 하나에만 멈춥니다.', pause: 'section' },
    ],
    'date-picker-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 직접 넣고, 달력에서 옮겨 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '먼저 달력 없이 날짜를 확정합니다.', pause: 'short' },
      { text: '그다음 이월 말일을 넘어 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      {
        target: ':scope > :not([data-narration="skip"]) table',
        text: '경계 표와 실제 도착한 날짜를 견줍니다.',
        pause: 'short',
      },
      { text: '정리하면, 화살표는 범위의 처음과 끝에서 멈춥니다.', pause: 'section' },
    ],
    'date-only-values': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 날짜에 시각이 있을까요?',
        pause: 'think',
      },
      { text: '없습니다. 그래서 시간대를 거치지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '설정 표에서 값과 표시 언어와 주 시작 요일은 따로입니다.',
        pause: 'short',
      },
      { text: '정리하면, 달력에 없는 날짜는 조용히 고치지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 직접 입력만으로 과업이 끝나야 합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 달력은 대화상자와 격자의 계약을 씁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 탐색 날짜와 선택한 날짜와 오늘을 구분합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 열지 않아도 됩니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 일부만 그리는 긴 목록을 다룹니다.', pause: 'section' },
    ],
  },
};
