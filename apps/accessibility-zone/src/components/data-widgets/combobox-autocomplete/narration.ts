import type { NarrationScript } from '@it-tech-blog/ui';

/** 14.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '입력한 글자와 고른 값은 같은 것일까요?', pause: 'think' },
      { text: '아닙니다. 확정하기 전까지는 다릅니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 고른 값만 확정되는 콤보박스를 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 입력 칸에서 후보를 가리킵니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 키와 누르기의 정책을 맞춰요.', pause: 'short' },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 늦은 응답과 한글 조합을 다룹니다.',
        pause: 'section',
      },
    ],
    'combobox-contract': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 초점은 어디에 둘까요?',
        pause: 'think',
      },
      { text: '입력 칸에 둡니다. 글자를 계속 쳐야 하니까요.', pause: 'short' },
      {
        target: 'table',
        text: '속성 표에서 가리키는 후보는 아이디로 알립니다.',
        pause: 'short',
      },
      { text: '정리하면, 목록이 바뀌거나 닫히면 가리키던 후보를 비웁니다.', pause: 'section' },
    ],
    'four-values-and-keys': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 어떤 조작이 값을 바꿀까요?',
        pause: 'think',
      },
      { text: '후보를 가리킨 뒤의 엔터와, 후보 누르기뿐입니다.', pause: 'short' },
      {
        target: 'table',
        text: '정책 표에서 이스케이프와 탭은 값을 바꾸지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 안내 글과 실제 동작이 같아야 합니다.', pause: 'section' },
    ],
    'combobox-practice': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 응답 순서를 직접 바꿔 봅니다.',
        pause: 'short',
      },
      { target: 'ol', text: '두 번 검색하고, 나중 검색에 먼저 응답합니다.', pause: 'short' },
      { text: '그다음 닫고, 다시 찾아 확정해요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      {
        target: 'table',
        text: '기대 값 표와 관찰 값이 같은지 견줍니다.',
        pause: 'short',
      },
      { text: '정리하면, 확정하기 전까지 값은 그대로입니다.', pause: 'section' },
    ],
    'late-responses-and-ime': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 늦게 온 응답은 어떻게 할까요?',
        pause: 'think',
      },
      { text: '현재 요청이 아니면 버립니다.', pause: 'short' },
      {
        target: 'table',
        text: '상태 표에서 안내는 항목이 아니라 목록 밖의 글입니다.',
        pause: 'short',
      },
      { text: '한글 조합 중의 엔터는 입력기의 것이에요.', pause: 'short' },
      { text: '정리하면, 조합은 실제 입력기로 확인합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 초점은 입력 칸에 두고 후보는 아이디로 가리킵니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 값은 명시적으로 확정할 때만 바뀝니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 현재 요청의 응답만 후보를 바꿉니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 둘은 다른 값입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 표와 격자 가운데 무엇을 쓸지 고릅니다.', pause: 'section' },
    ],
  },
};
