import type { NarrationScript } from '@it-tech-blog/ui';

/** 15.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '화면을 돌리면 적던 값은 어떻게 될까요?', pause: 'think' },
      { text: '그대로 남아 있어야 합니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 기기 상태가 바뀌어도 과업을 잇게 만들 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 방향을 묶지 않고 동작 입력에 대안을 둡니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 확대를 막지 않고 보이는 영역을 읽어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 좁은 폼에서 값과 오류를 지킵니다.',
        pause: 'section',
      },
    ],
    'orientation-and-motion': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 가로 화면을 막으면 누가 막힐까요?',
        pause: 'think',
      },
      { text: '기기를 가로로 고정해 쓰는 사람입니다.', pause: 'short' },
      { target: 'table', text: '두 기준의 표에서 방향은 필수일 때만 제한합니다.', pause: 'short' },
      { text: '흔들기 같은 동작에는 버튼 대안과 끄기를 둬요.', pause: 'short' },
      { target: 'aside', text: '이 페이지는 센서를 켜지 않습니다.', pause: 'short' },
      { text: '정리하면, 방향과 동작은 덧붙인 길로만 씁니다.', pause: 'section' },
    ],
    'zoom-and-viewport': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 높이가 줄면 키보드가 뜬 걸까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 회전과 확대로도 줄어들어요.', pause: 'short' },
      {
        target: 'table',
        text: '값의 표에서 스크롤 영역의 높이를 먼저 확인합니다.',
        pause: 'short',
      },
      { text: '읽을 수 없는 값은 미확인으로 적어요.', pause: 'short' },
      { target: 'aside', text: '그래서 높이 변화에 맞춰 초점을 옮기지 않습니다.', pause: 'short' },
      { text: '정리하면, 확대를 막지 않고 칸이 보일 여유를 둡니다.', pause: 'section' },
    ],
    'narrow-form-practice': [
      { target: ':scope > h2', text: '자, 좁은 폼을 끝까지 써 볼까요?', pause: 'short' },
      { target: 'ol', text: '참석 인원을 비운 채 보내 오류를 만듭니다.', pause: 'short' },
      { text: '화면을 돌리고 다시 고쳐 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 값과 오류는 화면 크기와 따로 남습니다.', pause: 'section' },
    ],
    'device-procedure': [
      { target: ':scope > h2', text: '자, 실제 기기에서는 무엇을 볼까요?', pause: 'short' },
      {
        target: 'table',
        text: '확인 항목 표에서 회전과 가상 키보드를 차례로 봅니다.',
        pause: 'short',
      },
      { text: '확인하지 못한 줄은 미확인으로 남겨요.', pause: 'short' },
      { text: '정리하면, 기기에서 본 것만 관찰로 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 방향을 묶지 않고 동작 입력은 끌 수 있게 합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 확대를 막지 않고 높이로 키보드를 단정하지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 값과 오류는 회전과 확대 뒤에도 남습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 값은 그대로 남습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음 페이지에서는, 입력 방식을 바꿔 가며 같은 과업을 끝냅니다.', pause: 'section' },
    ],
  },
};
