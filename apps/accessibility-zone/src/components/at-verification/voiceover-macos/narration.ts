import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: 'VoiceOver가 읽는 위치와 키보드 초점은 같은 곳일까요?',
        pause: 'think',
      },
      { text: '같을 때도 있고 다를 때도 있습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 둘을 구분해 과업을 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 시작과 말 멈추기와 설정을 확인합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 커서와 초점과 그룹을 구분해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, Rotor로 과업을 하고 전이 과업을 합니다.',
        pause: 'section',
      },
    ],
    'start-stop-restore': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. VoiceOver는 어떻게 켜고 끌까요?',
        pause: 'think',
      },
      { text: 'Command-F5로 켜고 같은 키로 끕니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 말 멈추기와 VO 보조키와 설정 열기를 확인해요.',
        pause: 'short',
      },
      { target: 'aside', text: '설정을 매번 강제로 바꾸지 않습니다.', pause: 'short' },
      { text: '정리하면, 설정은 바꾸지 않고 읽어 적습니다.', pause: 'section' },
    ],
    'cursor-focus-group': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 읽어 간 입력란에 글자가 들어갈까요?',
        pause: 'think',
      },
      { text: '읽는 위치와 초점이 같은 곳에 있을 때만 들어갑니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 VoiceOver 커서와 키보드 초점과 현재 그룹을 구분해요.',
        pause: 'short',
      },
      { target: 'ol', text: '입력이 다른 곳에 들어가면 순서대로 확인합니다.', pause: 'short' },
      { text: '정리하면, 어긋난 조작이 차이가 생긴 단계입니다.', pause: 'section' },
    ],
    'rotor-route': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 긴 페이지에서 과업의 시작을 어떻게 찾을까요?',
        pause: 'think',
      },
      { text: 'Rotor로 제목이나 폼 컨트롤 목록을 엽니다.', pause: 'short' },
      { target: 'ol', text: 'VO-U로 열고 화살표로 목록과 항목을 골라요.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지에 다녀올 때는 브라우저의 뒤로 가기를 씁니다.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, Rotor에 없으면 순차 탐색으로 대조합니다.', pause: 'section' },
    ],
    'transition-task': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 프레임에 들어갔다가 나올 수 있을까요?',
        pause: 'think',
      },
      { text: '진입과 조작과 이탈을 따로 기록해 확인합니다.', pause: 'short' },
      {
        target: 'ol',
        text: '그룹으로 읽히면 그룹에 들어가는 키와 나오는 키를 써요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 읽는 위치만 바뀐 상황과 입력할 수 없는 상황을 나눕니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '읽는 위치가 움직였다고 초점이 움직인 것은 아닙니다.',
        pause: 'short',
      },
      { text: '정리하면, 읽기와 조작을 다른 줄에 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 커서와 초점과 그룹은 서로 다른 것입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, Rotor에 없는 항목은 설정과 순차 탐색으로 대조해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 읽을 수 있었는지와 조작할 수 있었는지를 나눠 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 다를 수 있습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 모바일입니다. 화면을 만지면 바로 눌릴까요?', pause: 'section' },
    ],
  },
};
