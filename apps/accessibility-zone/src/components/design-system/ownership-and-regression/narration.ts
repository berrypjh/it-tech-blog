import type { NarrationScript } from '@it-tech-blog/ui';

/** 20.5 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '공용 컴포넌트가 통과하면, 그것을 쓰는 화면도 괜찮을까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 문맥이 달라요.', pause: 'short' },
      { text: '이 페이지를 마치면, 변경을 판정하는 계약서를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 제공자와 소비자, 역할별 책임을 나눕니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 변경에서 복구 기준까지의 순서를 적어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 변경 제안 하나를 두 화면에서 판정합니다.',
        pause: 'section',
      },
    ],
    'who-owns-what': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 이름이 비어 있으면 누구의 문제일까요?',
        pause: 'think',
      },
      { text: '계약에 따라 다릅니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 이 저장소의 실제 제공 주체 네 층이에요.',
        pause: 'short',
      },
      { text: '층이 다르면 고칠 수 있는 곳도 다릅니다.', pause: 'short' },
      { text: '두 번째 표는 다섯 역할의 책임과 검사 시점을 적었어요.', pause: 'short' },
      { text: '정리하면, 계약이 없으면 서로 상대의 몫이라고 생각합니다.', pause: 'section' },
    ],
    'change-flow': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 변경은 어디서부터 시작할까요?',
        pause: 'think',
      },
      { text: '지금 상태의 재현부터입니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 재현, 검토, 소비 화면 검증, 안내, 확인, 복구 여섯 단계예요.',
        pause: 'short',
      },
      { text: '복구 기준은 관찰할 수 있는 문장으로 적습니다.', pause: 'short' },
      {
        target: 'aside',
        text: '컴포넌트 검사는 소비 화면이 넘긴 값을 보지 않아요.',
        pause: 'short',
      },
      { text: '정리하면, 소비 화면 검증이 따로 있어야 합니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 회차명을 없애면 두 화면이 똑같이 영향받을까요?',
        pause: 'think',
      },
      { text: '다릅니다.', pause: 'short' },
      { target: 'pre', text: '빈 계약서를 복사해 먼저 직접 채워 보세요.', pause: 'long' },
      { target: 'table', text: '풀이의 계약서는 아홉 항목입니다.', pause: 'short' },
      { text: '개인 설정은 조건부로 가능하고, 목록은 그대로는 안 돼요.', pause: 'short' },
      { text: '같은 이름이 여럿인 것만으로 위반이라고 하지 않습니다.', pause: 'short' },
      { text: '정리하면, 대상을 식별할 수 있는지를 계약으로 판단해요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 제공자와 소비자, 별도 패키지를 구분합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 변경은 재현에서 복구 기준까지 순서대로 다뤄요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 대상을 식별할 수 있는지로 판단합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 쓰는 화면에서 다시 확인합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 제보입니다. 제보 한 줄로 고칠 곳을 알 수 있을까요?', pause: 'section' },
    ],
  },
};
