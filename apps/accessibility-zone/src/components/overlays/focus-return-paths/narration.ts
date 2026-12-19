import type { NarrationScript } from '@it-tech-blog/ui';

/** 13.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '연 버튼이 사라지면 어디로 돌아갈까요?', pause: 'think' },
      { text: '계속 쓸 수 있는 가까운 자리로 갑니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 닫힌 이유마다 도착지를 정할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 겹친 창을 한 층씩 닫습니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 사라진 버튼 대신 갈 자리를 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 늦은 완료가 초점을 건드리지 않게 합니다.',
        pause: 'section',
      },
    ],
    'return-rules': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. Escape는 누가 처리할까요?',
        pause: 'think',
      },
      { text: '브라우저가 맨 위 창 하나만 닫습니다.', pause: 'short' },
      {
        target: 'table',
        text: '도착지 표에서 작성자가 옮기는 것은 삭제 뒤 하나뿐입니다.',
        pause: 'short',
      },
      { target: 'aside', text: 'focus를 불렀다고 도착한 것은 아닙니다.', pause: 'short' },
      { text: '정리하면, 도착했는지 활성 요소로 확인합니다.', pause: 'section' },
    ],
    'late-completion': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 닫은 창의 저장이 늦게 끝나면요?',
        pause: 'think',
      },
      { text: '데이터만 반영하고 지금 창은 그대로 둡니다.', pause: 'short' },
      {
        target: 'table',
        text: '응답 표에서 창을 닫는 것은 지금 창이 보낸 성공뿐입니다.',
        pause: 'short',
      },
      { text: '정리하면, 창을 열 때마다 세대 번호를 올립니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 창이 두 겹이면 Escape는 몇 번일까요?',
        pause: 'think',
      },
      { text: '두 번입니다. 한 번에 한 층씩 닫혀요.', pause: 'short' },
      { target: 'ol', text: '수정 창 안에서 삭제 확인을 열고 닫아 봅니다.', pause: 'short' },
      { text: '삭제와 늦은 저장도 해 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 예상한 도착지와 실제 위치를 함께 기록합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 겹친 창은 한 층씩 닫습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 연 버튼이 사라지면 갈 자리를 정하고 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 늦은 완료는 지금 창을 건드리지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 쓸 수 있는 가까운 자리입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '이렇게 13장, 대화상자와 팝오버와 툴팁이 끝났습니다.', pause: 'section' },
    ],
  },
};
