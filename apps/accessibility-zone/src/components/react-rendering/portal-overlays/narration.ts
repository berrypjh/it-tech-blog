import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '창을 문서의 다른 곳에 그리면 어떻게 될까요?', pause: 'think' },
      { text: '자리는 옮겨지지만 이벤트는 원래 부모를 따릅니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, Portal 안의 창을 닫고 복귀시킬 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, React 부모와 DOM 조상을 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 안정적인 host와 showModal을 다뤄요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 닫힌 뒤 초점이 돌아올 곳을 확인합니다.',
        pause: 'section',
      },
    ],
    'react-tree-vs-dom': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. Portal 안의 제출은 원래 부모에 닿을까요?',
        pause: 'think',
      },
      { text: '닿습니다. React 이벤트는 React 트리를 따라 올라가요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 Tab 순서와 id 참조와 스타일은 문서를 따릅니다.',
        pause: 'short',
      },
      { target: 'aside', text: 'Portal을 썼다고 모달이 되지는 않습니다.', pause: 'short' },
      { text: '정리하면, React 트리와 문서를 따로 적어 둡니다.', pause: 'section' },
    ],
    'stable-host': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. Portal은 어디에 그려야 할까요?',
        pause: 'think',
      },
      { text: '화면에 붙은 뒤 준비되는 하나의 host에 그립니다.', pause: 'short' },
      { text: '그리는 중에는 document를 읽지 않아요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 host가 바뀌면 안의 요소가 새로 만들어집니다.',
        pause: 'short',
      },
      { text: '정리하면, host는 같은 문서 안에 하나를 유지합니다.', pause: 'section' },
    ],
    'dialog-through-portal': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 닫는 길이 여럿이면 어떻게 정리할까요?',
        pause: 'think',
      },
      { text: 'close 이벤트 하나로 모읍니다.', pause: 'short' },
      { text: 'showModal은 dialog가 문서에 연결된 뒤에 불러요.', pause: 'short' },
      {
        target: 'table',
        text: '경로 표에서 저장은 한 번이고, 삭제하면 이웃 버튼으로 갑니다.',
        pause: 'short',
      },
      { target: 'aside', text: '앱 전체에 inert를 걸거나 Tab을 가두지 않습니다.', pause: 'short' },
      { text: '정리하면, 저장과 복귀는 한 곳에서 한 번만 합니다.', pause: 'section' },
    ],
    'portal-practice': [
      { target: ':scope > h2', text: '자, 직접 열고 닫아 볼까요?', pause: 'short' },
      { text: 'Escape와 취소와 저장으로 각각 닫아 보세요.', pause: 'short' },
      { text: '초점이 돌아오는 곳을 봅니다. 잠깐 멈추고 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 호출한 버튼이 없으면 이웃으로 갑니다.', pause: 'section' },
    ],
    'comparison-record': [
      { target: ':scope > h2', text: '자, 지금까지를 한 표로 모아 볼까요?', pause: 'short' },
      {
        target: 'table',
        text: '비교표는 JSX에서 초점 복귀까지 다섯 단계를 나란히 둡니다.',
        pause: 'short',
      },
      { text: '보조기술의 결과는 직접 확인하기 전까지 미확인입니다.', pause: 'short' },
      { text: '정리하면, 예상을 관찰처럼 적지 않습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, Portal은 자리만 바꾸고 이벤트는 React 트리를 따릅니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 모달은 이름 있는 dialog와 showModal에 맡깁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 닫힌 뒤에는 호출한 버튼이나 이웃으로 한 번만 갑니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 자리와 관계를 따로 지킵니다. 다음은 경로 전환이에요.',
        pause: 'section',
      },
    ],
  },
};
