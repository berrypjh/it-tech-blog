import type { NarrationScript } from '@it-tech-blog/ui';

/** 22.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '검사가 모두 통과했다면, 출시해도 될까요?', pause: 'think' },
      { text: '누가 정했는지와 실행하지 않은 검사에 따라 다릅니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 단계마다 완료 기준과 담당을 적을 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      { target: 'li:nth-child(1)', text: '먼저, 제품 단위 인수표를 씁니다.', pause: 'short' },
      { target: 'li:nth-child(2)', text: '그다음, 두 출시 시나리오를 판독해요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 판단이 어려운 세 경우를 풉니다.',
        pause: 'section',
      },
    ],
    'handover-table': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 결정권자를 둘로 적으면 어떻게 될까요?',
        pause: 'think',
      },
      { text: '아무도 정하지 않게 됩니다.', pause: 'short' },
      { target: 'table', text: '표는 기획부터 배포까지 다섯 단계의 인수표예요.', pause: 'short' },
      { text: '각 행의 완료 조건이 다음 단계의 들어오는 근거가 됩니다.', pause: 'short' },
      { text: '정리하면, 이름 대신 역할을 적어 표가 유효하게 둬요.', pause: 'section' },
    ],
    'two-release-scenarios': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 실패한 검사 수가 같으면 판단도 같을까요?',
        pause: 'think',
      },
      { text: '같지 않습니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 같은 수정의 두 시나리오를 견줘요.', pause: 'short' },
      { text: '우회가 없으면 멈추고, 검증된 대안이 있으면 조건을 붙입니다.', pause: 'short' },
      { text: '두 번째 표는 조건부 기록의 여섯 항목이에요.', pause: 'short' },
      { target: 'aside', text: '유예해도 실패한 검사는 실패로 남습니다.', pause: 'section' },
    ],
    'hard-cases': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 기한이 지난 유예는 아직 조건부일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 차단으로 돌아갑니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 기한 초과, 담당 부재, 엇갈린 평가예요.',
        pause: 'short',
      },
      { text: '풀이 표는 지금 상태와 누가 무엇을 하는지를 적었습니다.', pause: 'short' },
      { text: '엇갈린 평가에서는 어느 한쪽 근거도 버리지 않아요.', pause: 'short' },
      { text: '정리하면, 인수표는 만료일과 담당이 바뀔 때마다 다시 읽습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 각 행의 결정권자는 한 명입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 조건부 처리에는 여섯 항목이 모두 있어야 해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 유예는 검사 실패를 지우지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 미실행과 결정권자부터 봅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 외부 서비스입니다. 공급자의 보고서를 믿어도 될까요?', pause: 'section' },
    ],
  },
};
