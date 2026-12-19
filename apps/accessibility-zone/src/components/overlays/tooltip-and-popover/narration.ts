import type { NarrationScript } from '@it-tech-blog/ui';

/** 13.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '짧은 도움말은 언제 사라져야 할까요?', pause: 'think' },
      { text: '사용자가 떠나거나 닫을 때입니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 두 가지 도움말을 나눠 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, tooltip을 설명으로 잇습니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 유지하고 닫는 규칙을 정해요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 링크가 든 도움말을 버튼으로 엽니다.',
        pause: 'section',
      },
    ],
    'tooltip-contract': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. tooltip 안에 링크를 넣어도 될까요?',
        pause: 'think',
      },
      { text: '안 됩니다. tooltip은 초점을 받지 않아요.', pause: 'short' },
      {
        target: 'table',
        text: '기준과 결정 표에서 다시 열리는 규칙은 이 예제의 선택입니다.',
        pause: 'short',
      },
      { target: 'aside', text: '터치 화면에는 호버가 없습니다.', pause: 'short' },
      { text: '정리하면, 꼭 알아야 하는 내용은 본문에 둡니다.', pause: 'section' },
    ],
    'tooltip-practice': [
      { target: ':scope > h2', text: '자, tooltip을 열고 닫아 볼까요?', pause: 'short' },
      { target: 'ol', text: '버튼에 초점을 두고 Escape를 누릅니다.', pause: 'short' },
      { text: '초점이 그대로인지 확인해 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 닫은 뒤에는 떠났다 돌아와야 다시 열립니다.', pause: 'section' },
    ],
    'popover-for-controls': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 링크가 필요하면 어떻게 할까요?',
        pause: 'think',
      },
      { text: '여는 버튼을 따로 둡니다.', pause: 'short' },
      {
        target: 'table',
        text: '상황 표에서 바깥을 누르면 초점은 누른 곳으로 갑니다.',
        pause: 'short',
      },
      { text: '정리하면, 가던 길을 막지 않습니다.', pause: 'section' },
    ],
    'popover-practice': [
      { target: ':scope > h2', text: '자, 도움말 안으로 들어가 볼까요?', pause: 'short' },
      { target: 'ol', text: '버튼으로 열고 Tab으로 링크까지 갑니다.', pause: 'short' },
      { text: '두 가지로 닫아 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 닫힌 이유에 따라 초점의 자리가 다릅니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, tooltip은 조작할 것이 없는 설명입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 내용 위에서 유지하고 Escape로 닫습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 링크가 필요하면 버튼과 popover를 씁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 떠나거나 닫을 때입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 연 버튼이 사라지면 어디로 돌아갈지 봅니다.', pause: 'section' },
    ],
  },
};
