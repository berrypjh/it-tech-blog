import type { NarrationScript } from '@it-tech-blog/ui';

/** 17.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '스타일만 고쳤는데 전달되는 뜻이 달라질 수 있을까요?', pause: 'think' },
      { text: '달라질 수 있습니다. 그래서 층을 나눠 직접 확인해요.', pause: 'short' },
      { text: '이 페이지를 마치면, 사라진 경계를 좁혀 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 필수 상태와 장식을 나눠 넣는 법을 봅니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, display 값에 따라 달라지는 층을 따로 봐요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 17장의 최종 과업을 풉니다.',
        pause: 'section',
      },
    ],
    'generated-content': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 접수 마감을 스타일시트로만 넣으면 어떨까요?',
        pause: 'think',
      },
      { text: '문서의 글자에는 그 상태가 없게 됩니다.', pause: 'short' },
      {
        target: 'pre',
        text: '코드에서 한 판은 생성 콘텐츠로, 다른 판은 문서 글자로 넣었어요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 장식 기호를 켜고 꺼 보셔도 좋아요.', pause: 'long' },
      {
        target: 'aside',
        text: '생성 콘텐츠는 일괄 실패도, 무조건 읽힘도 아닙니다.',
        pause: 'short',
      },
      { text: '정리하면, 과업의 답이 되는 상태는 문서의 글자로 씁니다.', pause: 'section' },
    ],
    'display-contents': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. display: contents를 주면 목록은 사라질까요?',
        pause: 'think',
      },
      { text: 'DOM에는 남고, 목록 요소 자신의 박스만 없어집니다.', pause: 'short' },
      { text: '잠깐 멈추고 세 값을 하나씩 골라 보셔도 좋아요.', pause: 'long' },
      {
        target: 'table',
        text: '표에서 앞의 세 층은 실습에서, 뒤의 두 층은 직접 확인합니다.',
        pause: 'short',
      },
      { target: 'aside', text: '표준의 의도와 브라우저의 구현은 다를 수 있어요.', pause: 'short' },
      { text: '정리하면, 변수는 한 번에 하나만 바꿉니다.', pause: 'section' },
    ],
    'reading-evidence': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 읽은 값은 무엇을 증명할까요?',
        pause: 'think',
      },
      { text: '값을 읽은 그 층만 증명합니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 계산된 스타일은 이름이나 발화를 말해 주지 않아요.',
        pause: 'short',
      },
      { text: '근거 문서도 권고와 초안과 폐기된 기법을 구별합니다.', pause: 'short' },
      { text: '정리하면, 어디서 읽었는지를 함께 기록합니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 공지는 어느 경계에서 사라졌을까요?',
        pause: 'think',
      },
      { text: '고치기 전에 먼저 경계를 좁힙니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 17장의 네 경계와 견줄 정상 예시를 확인해요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 두 사례의 일곱 칸을 직접 적어 보세요.', pause: 'long' },
      {
        target: 'aside',
        text: '확인하지 못한 제보로 결함을 확정하지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 관찰과 가설을 나누고 재검사 조건을 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 필수 상태는 문서의 글자로, 장식은 생성 콘텐츠로 둡니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, DOM과 박스와 의미 노출과 보조기술을 따로 기록해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 실패한 경계를 좁혀 우회와 재검사 조건을 제안합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 달라질 수 있습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 실제 보조기술입니다. 확인했다는 말은 무엇을 뜻할까요?',
        pause: 'section',
      },
    ],
  },
};
