import type { NarrationScript } from '@it-tech-blog/ui';

/** 17.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '프레임에 제목을 붙이면 안쪽까지 해결될까요?', pause: 'think' },
      { text: '해결되지 않습니다. 안쪽은 별도의 문서이기 때문이에요.', pause: 'short' },
      { text: '이 페이지를 마치면, 프레임의 책임을 나눠 적을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 세 곳의 이름을 따로 책임집니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 키보드로 프레임을 드나들고 대체 경로를 확인해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 통합자와 공급자의 조치를 나눕니다.',
        pause: 'section',
      },
    ],
    'three-names': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. iframe의 title은 무엇에 붙는 이름일까요?',
        pause: 'think',
      },
      { text: '프레임이 무엇을 위한 것인지 알리는 라벨입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '코드에서 안쪽 문서는 자기 언어와 제목과 이름을 따로 가져요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 안쪽의 이름은 안쪽 문서를 만드는 쪽이 씁니다.',
        pause: 'short',
      },
      { text: '정리하면, 한 속성이 나머지를 대신하지 않습니다.', pause: 'section' },
    ],
    'frame-practice': [
      {
        target: ':scope > h2',
        text: '자, 이제 실습입니다. 프레임 안으로 Tab을 눌러 들어가 볼까요?',
        pause: 'think',
      },
      {
        target: 'ol',
        text: '단계마다 부모 문서의 activeElement를 먼저 예상해 보세요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 직접 해 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 프레임이 사라져도 글로 된 경로는 남습니다.', pause: 'section' },
    ],
    'origin-and-evidence': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 우리가 쓴 문서면 부모가 읽을 수 있을까요?',
        pause: 'think',
      },
      { text: '그렇지 않습니다. 저작 통제와 출처는 다른 축이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 이 글의 프레임은 우리가 썼지만 부모가 읽지 못합니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '검사 도구의 권한은 페이지 스크립트의 권한이 아닙니다.',
        pause: 'short',
      },
      { text: '정리하면, 관찰마다 근거를 따로 붙입니다.', pause: 'section' },
    ],
    responsibility: [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 서드파티가 만든 부분은 빼도 될까요?',
        pause: 'think',
      },
      { text: '빼지 않습니다. 통과의 이유도 제외의 이유도 아니에요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 대체 경로는 통합자가 처음부터 제공합니다.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '계약상의 조치와 적합성 진술은 다른 문서입니다.',
        pause: 'short',
      },
      { text: '정리하면, 누가 무엇을 하는지 나눠 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 프레임과 안쪽 문서와 안쪽 조작의 이름은 따로입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 저작 통제와 출처는 다른 축입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 서드파티라는 이유로 통과시키거나 제외하지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 제목은 프레임까지만 알립니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 편집기입니다. 사용자가 쓴 글의 구조는 누가 지킬까요?', pause: 'section' },
    ],
  },
};
