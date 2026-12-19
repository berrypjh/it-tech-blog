import type { NarrationScript } from '@it-tech-blog/ui';

/** 17.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '편집기로 올린 글의 제목과 대체 텍스트는 누가 지킬까요?',
        pause: 'think',
      },
      { text: '편집기가 지킵니다. 작성자가 판단할 수 있게 도와야 해요.', pause: 'short' },
      { text: '이 페이지를 마치면, 발행 뒤에 남는 구조를 확인할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 도구의 접근성과 결과물의 접근성을 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 초안과 발행본을 구분하고 왕복을 확인해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 변환에서 사라지는 정보를 진단합니다.',
        pause: 'section',
      },
    ],
    'tool-and-output': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 편집 화면이 접근 가능하면 충분할까요?',
        pause: 'think',
      },
      { text: '충분하지 않습니다. 발행된 글은 따로 확인해야 해요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 작성 도구 접근성 지침은 두 부분으로 나뉩니다.',
        pause: 'short',
      },
      { target: 'aside', text: '이 지침은 2015년 권고이고 WCAG 2.0을 가리킵니다.', pause: 'short' },
      { text: '정리하면, 도구와 결과물을 따로 확인합니다.', pause: 'section' },
    ],
    'editor-practice': [
      {
        target: ':scope > h2',
        text: '자, 이제 실습입니다. 대체 텍스트 없이 미리보기를 누르면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '미리보기가 열리지 않고 그 칸으로 돌아갑니다.', pause: 'short' },
      {
        target: 'ol',
        text: '단계마다 발행본의 제목과 목록과 alt를 먼저 예상해 보세요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 취소하면 발행본은 그대로 남습니다.', pause: 'section' },
    ],
    'round-trip': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 편집기는 무엇을 받아야 할까요?',
        pause: 'think',
      },
      { text: '글자 모양이 아니라 뜻을 받습니다.', pause: 'short' },
      {
        target: 'pre',
        text: '코드에서 초안의 값은 실제 제목과 목록과 대체 텍스트가 돼요.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '글자 수로 대체 텍스트의 품질을 판정하지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 장식 이미지의 빈 alt도 의도한 값입니다.', pause: 'section' },
    ],
    'transform-loss': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 정보는 어느 단계에서 사라질까요?',
        pause: 'think',
      },
      { text: '붙여넣기와 정제와 내보내기 같은 변환 단계입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '고정 사례에서 목록은 남고 제목 요소와 alt가 사라졌어요.',
        pause: 'short',
      },
      { target: 'aside', text: '이 글은 실제 CMS를 검증하지 않았습니다.', pause: 'short' },
      { text: '정리하면, 입력과 출력을 나란히 두고 진단합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 도구의 접근성과 결과물의 접근성은 다른 질문입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 이미지의 쓰임에 따라 대체 텍스트를 적거나 비웁니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 변환은 입력과 출력을 나란히 두고 진단합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 편집기가 지킵니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 CSS입니다. 스타일만 바꿔도 뜻이 달라질까요?', pause: 'section' },
    ],
  },
};
