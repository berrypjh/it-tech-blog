import type { NarrationScript } from '@it-tech-blog/ui';

/** 22.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '수정했다고 답장을 보냈다면, 그 제보는 끝난 것일까요?',
        pause: 'think',
      },
      { text: '끝나지 않았을 수 있습니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 제보를 접수부터 재개까지 한 기록으로 이을 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 도움 수단의 위치와 연락 수단을 구분합니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(2)', text: '그다음, 변경을 재검토 신호로 기록해요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 최종 과업에서 기록을 다시 엽니다.',
        pause: 'section',
      },
    ],
    'help-and-contact': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 모든 사이트가 문의 창구를 새로 만들어야 할까요?',
        pause: 'think',
      },
      { text: '아닙니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 3.2.6이 묻는 것과 묻지 않는 것이에요.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: '연락 수단을 둘 이상 두는 것은 이 페이지의 설계 제안입니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 연락하는 길과 해결을 확인하는 근거를 나눠요.', pause: 'short' },
      { text: '정리하면, 두 질문은 담당과 근거가 다릅니다.', pause: 'section' },
    ],
    'change-signals': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 새 버전이 나왔다면 재발로 기록할까요?',
        pause: 'think',
      },
      { text: '아닙니다. 다시 확인하라는 신호입니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 변경 네 가지에 같은 여섯 항목을 적어요.',
        pause: 'short',
      },
      { text: '두 번째 표는 재검토 신호와 관찰된 재발을 나눕니다.', pause: 'short' },
      {
        target: 'aside',
        text: '지난 버전의 확인을 새 버전 칸에 옮겨 적지 않아요.',
        pause: 'short',
      },
      { text: '정리하면, 예전 기록은 지우지 않고 이력으로 둡니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 답이 없으면 해결된 것으로 닫아도 될까요?',
        pause: 'think',
      },
      { text: '닫지 않습니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 이 기록에서 쓰는 여섯 상태의 뜻이에요.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '빈 기록은 열한 칸입니다. 먼저 시간순으로 직접 채워 보세요.',
        pause: 'long',
      },
      { text: '채운 예는 접수부터 재개까지 일곱 단계를 잇습니다.', pause: 'short' },
      { text: '변경 전후 기록을 펼치면 종료와 재개 시점을 나란히 볼 수 있어요.', pause: 'short' },
      { text: '정리하면, 다시 열 때 기존 증거를 보존하고 이어 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '첫째, 새 버전은 재검토 신호이고 재발과 구별합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 무응답과 재현 안 됨은 해결이 아니에요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 다시 열 때는 기존 기록과 증거를 보존합니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 종료 근거와 재개 조건까지 적습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 새 과제입니다. 원인을 모르는 제보는 무엇부터 적을까요?',
        pause: 'section',
      },
    ],
  },
};
