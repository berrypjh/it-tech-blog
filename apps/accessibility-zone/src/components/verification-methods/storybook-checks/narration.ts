import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '스토리의 검사가 통과하면, 그 컴포넌트를 쓰는 화면도 괜찮을까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 스토리는 앱에서 떼어 낸 한 장면이에요.', pause: 'short' },
      { text: '이 페이지를 마치면, 단계마다 더 확인할 것을 말할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 실제 스토리에서 하나의 변형을 읽습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 변형과 조합, 소비 화면의 세 단계를 견줘요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 수집 범위와 검사 범위를 확인합니다.',
        pause: 'section',
      },
    ],
    'one-variant': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 스토리 하나는 무엇을 고정할까요?',
        pause: 'think',
      },
      { text: '컴포넌트의 한 변형을 고정해요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 이 저장소의 설정 버튼과 표 스토리 다섯 개입니다.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '첫 번째 코드는 설정을 열고 다크 버튼의 aria-pressed를 확인해요.',
        pause: 'short',
      },
      { text: '새로고침과 쿠키는 스토리 안에 없습니다.', pause: 'short' },
      { text: '정리하면, 이름 붙이지 않은 조합은 검사되지 않은 것입니다.', pause: 'section' },
    ],
    'three-stages': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 단계가 올라가면 무엇이 더해질까요?',
        pause: 'think',
      },
      { text: '확인할 것이 더해져요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 변형, 조합, 실제 소비 화면에서 확인되는 것을 견줍니다.',
        pause: 'short',
      },
      { text: '스토리의 기본 테마는 라이트이고, 앱의 기본 테마는 다크예요.', pause: 'short' },
      {
        target: 'pre',
        text: '코드는 실제 화면에서 테마가 새로고침 뒤에도 남는지 확인합니다.',
        pause: 'short',
      },
      { target: 'aside', text: '스토리의 링크는 단순한 a 요소로 바뀐 대역이에요.', pause: 'short' },
      { text: '정리하면, 두 검사는 서로를 대신하지 못합니다.', pause: 'section' },
    ],
    'collection-scope': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 통과라는 한 줄은 무엇을 말해 줄까요?',
        pause: 'think',
      },
      { text: '수집과 규칙의 범위는 말해 주지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 수집하는 스토리, 빼는 스토리, 검사 범위와 규칙, 시점을 적었어요.',
        pause: 'short',
      },
      { text: '검사는 방문이 끝난 마지막 화면을 한 번 봅니다.', pause: 'short' },
      { target: 'pre', text: '코드는 교육용이고, 실행한 적이 없는 스토리예요.', pause: 'short' },
      { text: '정리하면, 범위를 기록에 함께 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 변형 하나의 통과는 그 설정에서의 결과입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 라우팅과 쿠키는 실제 소비 화면에서만 확인돼요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 수집 범위와 검사 시점을 기록에 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 화면은 따로 확인해야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 수동 검사입니다. 창을 좁히면 400% 확대와 같을까요?', pause: 'section' },
    ],
  },
};
