import type { NarrationScript } from '@it-tech-blog/ui';

/** 20.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '소개에 접근성 지원이라고 적혀 있으면 충분할까요?', pause: 'think' },
      { text: '충분하지 않습니다. 어떤 조합인지가 없어요.', pause: 'short' },
      { text: '이 페이지를 마치면, 근거의 종류를 나눠 평가할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 세 가지 재료를 과업 단위로 비교합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 설정 팝오버를 근거별로 평가해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 도입과 보류, 교체의 조건을 정합니다.',
        pause: 'section',
      },
    ],
    'three-kinds': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 동작 도구를 쓰면 라이브러리가 책임질까요?',
        pause: 'think',
      },
      { text: '절반만 책임집니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 동작 도구, 완성형 UI, 네이티브 요소를 견줘요.',
        pause: 'short',
      },
      { text: '어느 재료든 이름과 모양의 일부는 소비자가 채웁니다.', pause: 'short' },
      { text: '정리하면, 누가 무엇을 채우는지를 적어야 평가할 수 있어요.', pause: 'section' },
    ],
    'popover-audit': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 코드를 읽으면 닫힌 뒤의 초점을 알 수 있을까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 실행해 봐야 해요.', pause: 'short' },
      { target: 'pre', text: '코드는 설정 팝오버의 실제 소비 코드입니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 읽은 것, 조회와 기존 검사가 알려 준 것, 미확인을 나눠요.',
        pause: 'short',
      },
      { text: '미확인이 많다는 것은 결함이 아니라 아직 모른다는 뜻입니다.', pause: 'short' },
      { target: 'aside', text: '글자 크기 선택지의 이름은 소비 코드가 정해요.', pause: 'short' },
      { text: '정리하면, 근거의 종류를 섞지 않습니다.', pause: 'section' },
    ],
    'adopt-hold-replace': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 미확인 칸은 그대로 둬도 될까요?',
        pause: 'think',
      },
      { text: '그대로 두면 잊힙니다.', pause: 'short' },
      { target: 'table', text: '표는 조합마다 판정과 조건, 임시 대안을 적었어요.', pause: 'short' },
      { text: '임시 대안은 모두 소비 코드에서 할 수 있는 일입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '최소 재현에는 환경, 버전, 순서, 기대, 실제가 들어가요.',
        pause: 'short',
      },
      { text: '정리하면, 판정은 패키지 전체가 아니라 조합마다 내립니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 지원한다는 문구는 근거가 아닙니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 지원 여부는 과업과 조합마다 판정해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 미확인에는 최소 재현을 붙여 넘깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 조합마다 확인해야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 책임입니다. 컴포넌트가 통과하면 쓰는 화면도 괜찮을까요?', pause: 'section' },
    ],
  },
};
