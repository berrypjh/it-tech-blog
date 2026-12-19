import type { NarrationScript } from '@it-tech-blog/ui';

/** 22.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '한 명이 과업을 끝냈다면, 모두에게 문제없다고 말할 수 있을까요?',
        pause: 'think',
      },
      { text: '말할 수 없습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 사용자 참여 평가를 계획하고 기록할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 세 가지 평가의 역할을 구분합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 참여 계획과 동의 항목을 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 관찰을 개선 조건으로 바꿉니다.',
        pause: 'section',
      },
    ],
    'three-kinds-of-evidence': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 기준을 충족하면 사용자 평가는 건너뛰어도 될까요?',
        pause: 'think',
      },
      { text: '건너뛸 수 없습니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 세 평가가 답하는 질문을 견줘요.', pause: 'short' },
      {
        target: 'aside',
        text: '한 사람의 결과는 그 사람의 전략과 환경에서 나온 결과입니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 유도문과 목표만 주는 과업 문장을 견줘요.', pause: 'short' },
      { text: '정리하면, 과업은 목표만 주고 방법을 지시하지 않습니다.', pause: 'section' },
    ],
    'session-plan-and-consent': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 녹음을 거절하면 평가에서 빼야 할까요?',
        pause: 'think',
      },
      { text: '빼지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 다양성, 참여 방식, 휴식, 지원, 사례비를 정해요.',
        pause: 'short',
      },
      { text: '두 번째 표는 동의 전에 알리는 것과 거절할 때의 대안입니다.', pause: 'short' },
      { target: 'aside', text: '동의서도 참여자가 쓸 수 있는 형식으로 줘요.', pause: 'short' },
      { text: '정리하면, 거절하거나 중단해도 불이익이 없어야 합니다.', pause: 'section' },
    ],
    'observation-to-requirement': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 앞으로 돌아갔다면 실패한 것일까요?',
        pause: 'think',
      },
      { text: '그렇게 단정할 수 없습니다.', pause: 'short' },
      {
        target: 'pre',
        text: '빈 관찰 기록은 열 칸입니다. 본 것과 해석을 나눠 적어요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '채운 예는 가상의 관찰 하나에서 가설 둘을 세웁니다.',
        pause: 'short',
      },
      { text: '후속 질문은 답을 담지 않고 무엇을 하려 했는지만 물어요.', pause: 'short' },
      { text: '정리하면, 개선 조건은 다음에 눈으로 확인할 수 있게 씁니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 한 사람의 결과를 일반화하지 않습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 과업은 목표만 제시해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 관찰을 가설과 질문, 개선 조건으로 바꿉니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 본 것을 수와 함께 적습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 완료 기준입니다. 고쳤다는 것은 누가 정할까요?', pause: 'section' },
    ],
  },
};
