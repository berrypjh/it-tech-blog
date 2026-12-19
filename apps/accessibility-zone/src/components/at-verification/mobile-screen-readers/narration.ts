import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '화면 낭독기를 켠 휴대전화에서 버튼을 만지면 바로 눌릴까요?',
        pause: 'think',
      },
      { text: '눌리지 않습니다. 만지면 읽고, 두 번 탭해야 실행돼요.', pause: 'short' },
      { text: '이 페이지를 마치면, 모바일 과업을 경로별로 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 두 플랫폼의 시작과 정지를 확인합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 대표 제스처와 접근성 초점을 구분해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 직접 터치와 보조기술 경로를 따로 기록합니다.',
        pause: 'section',
      },
    ],
    'start-stop-restore': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 켠 뒤에 한 번 탭으로 끌 수 있을까요?',
        pause: 'think',
      },
      { text: '끌 수 없습니다. 그래서 끄는 길부터 확인해요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 두 플랫폼의 켜고 끄기와 말 멈추기를 견주어 봅니다.',
        pause: 'short',
      },
      { target: 'aside', text: '켜기 전에 끄는 길을 한 번 해 봅니다.', pause: 'short' },
      { text: '정리하면, 두 조합은 환경표를 따로 씁니다.', pause: 'section' },
    ],
    'gestures-and-focus': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 두 번 탭은 무엇을 실행할까요?',
        pause: 'think',
      },
      { text: '접근성 초점이 있는 항목을 실행합니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 터치 탐색과 순차 이동과 활성화의 제스처를 확인해요.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '제스처는 기기와 버전과 사용자 설정에 따라 다릅니다.',
        pause: 'short',
      },
      { text: '정리하면, 초점의 위치와 탭한 자리를 따로 적습니다.', pause: 'section' },
    ],
    'task-route': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 모바일에서는 어떤 과업을 할까요?',
        pause: 'think',
      },
      { text: '연습 두 단계와 과업 두 단계를 차례로 합니다.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지에 다녀올 때는 브라우저의 뒤로 가기를 써요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 순서 바꾸기는 끌지 않고 버튼만으로 합니다.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 부분 과업은 범위를 밝혀 적습니다.', pause: 'section' },
    ],
    'direct-touch-and-at': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 직접 터치가 되면 화면 낭독기로도 될까요?',
        pause: 'think',
      },
      { text: '그렇지 않습니다. 두 경로는 따로 확인해요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 한 과업을 직접 터치와 보조기술 경로 두 줄로 적습니다.',
        pause: 'short',
      },
      { target: 'aside', text: '에뮬레이션은 기기에서 한 검사가 아닙니다.', pause: 'short' },
      { text: '정리하면, 실기기가 없으면 미실행으로 남깁니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 두 플랫폼은 별개의 조합이고 끄는 길부터 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 두 번 탭은 접근성 초점이 있는 항목을 실행해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 직접 터치와 보조기술 경로를 따로 기록합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 두 번 탭해야 실행됩니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 추가 환경입니다. 확대나 음성 제어로도 된 걸까요?',
        pause: 'section',
      },
    ],
  },
};
