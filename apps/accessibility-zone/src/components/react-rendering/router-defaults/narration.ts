import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.6 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '라우터는 어디까지 알아서 해 줄까요?', pause: 'think' },
      { text: '제목 안내와 스크롤까지입니다. 초점은 정해 주지 않아요.', pause: 'short' },
      { text: '이 페이지를 마치면, 기본 동작과 앱의 몫을 나눌 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 두 가지 이동의 값을 기록합니다.', pause: 'short' },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 문서와 구현과 관찰을 나눠 적어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 필요한 곳만 고치는 법을 봅니다.',
        pause: 'section',
      },
    ],
    'direct-vs-link': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 같은 글을 두 방법으로 열면 무엇이 다를까요?',
        pause: 'think',
      },
      { text: '주소와 제목은 같고, 초점과 스크롤은 다를 수 있습니다.', pause: 'short' },
      { target: 'ol', text: '단계마다 콘솔에서 값을 읽어 적어 보세요.', pause: 'short' },
      {
        target: 'table',
        text: '관찰해서 기록이라고 적힌 칸은 예상으로 채우지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 두 이동의 값을 같은 표에 적습니다.', pause: 'section' },
    ],
    'four-sources': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 문서에 있으면 믿어도 될까요?',
        pause: 'think',
      },
      { text: '문서와 설치된 구현이 다를 수 있습니다.', pause: 'short' },
      { target: 'table', text: '표에서 안내와 스크롤과 초점을 근거별로 나눕니다.', pause: 'short' },
      { target: 'pre', text: '이 버전은 제목이나 첫 h1이 달라졌을 때만 알려요.', pause: 'short' },
      { target: 'aside', text: '구현을 읽은 것과 관찰한 것은 다릅니다.', pause: 'short' },
      { text: '정리하면, 근거의 종류를 함께 적습니다.', pause: 'section' },
    ],
    'app-responsibility': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 이동할 때마다 초점을 옮겨도 될까요?',
        pause: 'think',
      },
      { text: '전역에서 강제하지 않습니다.', pause: 'short' },
      { target: 'table', text: '표에서 맡을 일과 하지 않을 일을 견주어 보세요.', pause: 'short' },
      { target: 'pre', text: '전역 강제는 뒤로 가기의 위치 복원과 겹칩니다.', pause: 'short' },
      { target: 'aside', text: '이 글은 실제 이동을 콘솔로 직접 읽습니다.', pause: 'short' },
      { text: '정리하면, 조건을 채우고 필요한 화면만 고칩니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 직접 방문과 Link 전환을 같은 표에 기록합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 문서와 구현과 관찰과 보완을 나눠 적습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 전역 강제 대신 필요한 곳만 고칩니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 초점은 앱의 몫입니다. 다음은 서버 렌더링의 중간 상태예요.',
        pause: 'section',
      },
    ],
  },
};
