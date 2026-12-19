import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.8 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '먼저 보여 준 값이 나중에 실패하면 어떻게 할까요?', pause: 'think' },
      { text: '확정된 값으로 돌아가고, 적던 값은 남깁니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 뒤늦은 실패에서도 입력을 지킬 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 확정값과 표시 값과 초안을 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 어느 요청이 화면을 가지는지 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 응답이 와도 초점을 지키는 법을 봅니다.',
        pause: 'section',
      },
    ],
    'state-model': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 값 하나로 저장 상태를 다 담을 수 있을까요?',
        pause: 'think',
      },
      { text: '담을 수 없습니다. 되돌아갈 값이 따로 있어야 해요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 이번 경쟁은 같은 레코드에 대한 쓰기입니다.',
        pause: 'short',
      },
      { target: 'aside', text: '화면의 정책은 서버의 일관성을 대신하지 못합니다.', pause: 'short' },
      { text: '정리하면, 확정값은 응답이, 초안은 사용자가 바꿉니다.', pause: 'section' },
    ],
    'ownership-policy': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 늦게 온 응답은 화면을 바꿔도 될까요?',
        pause: 'think',
      },
      { text: '가장 최근의 유효한 요청만 화면을 바꿉니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 무효가 된 요청의 응답은 기록에만 남습니다.',
        pause: 'short',
      },
      { target: 'pre', text: '실패하면 확정값은 그대로이고 초안은 손대지 않아요.', pause: 'short' },
      { target: 'aside', text: '취소는 서버 저장의 철회를 보장하지 않습니다.', pause: 'short' },
      { text: '정리하면, 요청 세대로 유효한 응답을 가립니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 이제 최종 과업입니다. 응답 순서를 직접 정해 볼까요?',
        pause: 'think',
      },
      {
        target: 'ol',
        text: '단계마다 확정값과 표시 값과 초안을 먼저 적어 보세요.',
        pause: 'short',
      },
      { text: '정리하면, 뒤늦은 실패는 확정된 값을 바꾸지 못합니다.', pause: 'section' },
    ],
    'focus-and-boundaries': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 실패가 오면 초점을 오류로 옮겨야 할까요?',
        pause: 'think',
      },
      { text: '옮기지 않습니다. 하던 입력을 끊지 않아요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 초점은 누른 컨트롤이 사라질 때만 옮깁니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '보조기술의 결과는 직접 확인하기 전까지 미확인입니다.',
        pause: 'short',
      },
      { text: '정리하면, 필요한 한 문장만 알립니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 확정값과 표시 값과 초안과 오류를 따로 둡니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 가장 최근의 유효한 요청만 화면을 바꿉니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 응답이 와도 초점을 빼앗지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 확정값으로 돌아갑니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 Shadow DOM입니다. 바깥의 label이 안쪽 입력에 닿을까요?',
        pause: 'section',
      },
    ],
  },
};
