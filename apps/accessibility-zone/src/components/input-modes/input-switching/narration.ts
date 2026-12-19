import type { NarrationScript } from '@it-tech-blog/ui';

/** 15.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '입력 방식을 바꾸면 하던 일은 어떻게 될까요?', pause: 'think' },
      { text: '끊기지 않고 이어져야 합니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 어느 방식으로도 같은 과업을 끝내게 만들 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 보이는 글자를 이름에 담습니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 어느 입력 방식도 배제하지 않아요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 최종 과업으로 15장을 마칩니다.',
        pause: 'section',
      },
    ],
    'names-for-speech': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 말로 버튼을 누르려면 무엇이 필요할까요?',
        pause: 'think',
      },
      { text: '보이는 글자가 이름에 들어 있어야 합니다.', pause: 'short' },
      {
        target: 'table',
        text: '세 경우의 표에서 이름이 다르면 말로 부를 수 없어요.',
        pause: 'short',
      },
      { text: '줄마다 같은 이름이면 어느 줄인지 정해지지 않습니다.', pause: 'short' },
      { target: 'aside', text: '이 페이지는 음성 인식을 흉내 내지 않습니다.', pause: 'short' },
      { text: '정리하면, 보이는 글자를 이름으로 쓰고 항목으로 구별합니다.', pause: 'section' },
    ],
    'concurrent-input': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 첫 입력이 터치였다면 터치 기기일까요?',
        pause: 'think',
      },
      { text: '그렇게 정할 수 없어요. 키보드를 곧 연결할 수 있습니다.', pause: 'short' },
      { target: 'table', text: '세 기준의 표에서 수준이 서로 다릅니다.', pause: 'short' },
      { text: '버튼의 click 하나가 모든 입력을 받아요.', pause: 'short' },
      { text: '정리하면, 입력 방식을 묻지 않고 초점을 남깁니다.', pause: 'section' },
    ],
    'final-task': [
      { target: ':scope > h2', text: '자, 최종 과업입니다.', pause: 'short' },
      { target: 'ol', text: '먼저 끌다가 취소하고, 버튼으로 한 칸 내립니다.', pause: 'short' },
      { text: '그다음 키보드로 다시 올려 보세요. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 방식이 바뀌어도 순서와 초점이 이어집니다.', pause: 'section' },
    ],
    'task-record': [
      { target: ':scope > h2', text: '자, 세 장면을 기록해 볼까요?', pause: 'short' },
      { text: '장면마다 일곱 칸을 채웁니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      {
        target: ':scope > :not([data-narration="skip"]) table',
        text: '기기 확인 표의 항목은 실제 기기에서 따로 봅니다.',
        pause: 'short',
      },
      { text: '정리하면, 확인하지 않은 것은 미확인으로 둡니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 보이는 글자가 이름에 들어 있어야 말로 부릅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 첫 입력으로 다른 입력을 배제하지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '셋째, 끝에 닿은 버튼에서도 초점을 잃지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 하던 일은 이어집니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '이렇게 15장, 모바일과 다양한 입력 방식이 끝났습니다.', pause: 'section' },
    ],
  },
};
