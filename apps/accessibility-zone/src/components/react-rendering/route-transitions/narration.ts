import type { NarrationScript } from '@it-tech-blog/ui';

/** 16.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '화면만 바뀌는 이동은 누가 알려 줄까요?', pause: 'think' },
      { text: '브라우저가 해 주던 일을 앱이 정해야 합니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 이동마다 제목과 초점을 정할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 새 문서와 같은 문서를 구분합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 쿼리 필터의 초점과 안내를 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 실제 뒤로 가기로 확인합니다.',
        pause: 'section',
      },
    ],
    'document-or-same': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 주소가 바뀌면 늘 새 문서일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 사용자가 읽는 대상이 바뀌었는지로 정해요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 필터는 같은 문서라 제목과 초점을 그대로 둡니다.',
        pause: 'short',
      },
      { target: 'aside', text: '이동은 실제 주소가 있는 링크로 만듭니다.', pause: 'short' },
      { text: '정리하면, 이동의 종류부터 나눕니다.', pause: 'section' },
    ],
    'title-announce-focus': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 기준은 초점을 어디로 보내라고 할까요?',
        pause: 'think',
      },
      { text: '방법은 정하지 않습니다. 결과만 요구해요.', pause: 'short' },
      { target: 'table', text: '표의 오른쪽 칸은 이 글이 고른 정책입니다.', pause: 'short' },
      { target: 'pre', text: '필터는 초점을 두고 결과를 글로 한 번 알립니다.', pause: 'short' },
      { target: 'aside', text: '같은 안내를 두 번 내지 않습니다.', pause: 'short' },
      { text: '정리하면, 기준과 정책을 따로 적습니다.', pause: 'section' },
    ],
    'filter-practice': [
      {
        target: ':scope > h2',
        text: '자, 이제 직접 해 볼 차례입니다. 필터를 누르면 초점은 어디에 남을까요?',
        pause: 'think',
      },
      {
        target: 'ol',
        text: '단계마다 주소와 결과와 초점을 예상한 뒤 눌러 보세요.',
        pause: 'short',
      },
      { text: '정리하면, 주소가 필터의 하나뿐인 출처입니다.', pause: 'section' },
    ],
    'back-forward': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 뒤로 가면 무엇이 돌아올까요?',
        pause: 'think',
      },
      { text: '주소에 담긴 것은 돌아옵니다.', pause: 'short' },
      { target: 'table', text: '떠나기 전에 표의 항목을 적어 두세요.', pause: 'short' },
      { target: 'aside', text: '관찰은 브라우저의 뒤로 가기 버튼으로 합니다.', pause: 'short' },
      { text: '정리하면, 스크롤과 초점은 관찰해서 기록합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 새 문서인지 같은 문서인지부터 정합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 필터는 초점을 두고 결과를 한 번 알립니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 되돌아올 상태는 주소에 둡니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 이동마다 앱이 정합니다. 다음은 라우터의 기본 동작이에요.',
        pause: 'section',
      },
    ],
  },
};
