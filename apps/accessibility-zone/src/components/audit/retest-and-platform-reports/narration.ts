import type { NarrationScript } from '@it-tech-blog/ui';

/** 21.6 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '수정 완료라는 한 줄로, 감사가 끝날까요?', pause: 'think' },
      { text: '끝나지 않습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 재검증할 수 있는 감사 보고서를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 수정 전후를 같은 조건으로 견줍니다.',
        pause: 'short',
      },
      { target: 'li:nth-child(3)', text: '그다음, 플랫폼 결함 제보 초안을 써요.', pause: 'short' },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 최종 과업에서 감사 보고서를 씁니다.',
        pause: 'section',
      },
    ],
    'fix-and-retest': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 코드를 읽어 확인했다면 재검증은 끝일까요?',
        pause: 'think',
      },
      { text: '끝나지 않았습니다.', pause: 'short' },
      { target: 'pre', text: '첫 번째 코드는 이름이 없는 수정 전 버튼이에요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 기대와 자동 검사, 실제 관찰을 나눈 상태표입니다.',
        pause: 'short',
      },
      { text: '오른쪽 두 열은 모두 미실행이에요. 통과로 바꿔 적지 않습니다.', pause: 'short' },
      { text: '코드 변경과 검사 통과, 과업 회복은 근거가 서로 달라요.', pause: 'short' },
      { text: '정리하면, 확인하지 못한 조합은 잔여 위험으로 적습니다.', pause: 'section' },
    ],
    'platform-report-draft': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 한 브라우저만 다르면 바로 제보해도 될까요?',
        pause: 'think',
      },
      { text: '아직 안 됩니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 저작 오류와 설정, 지원 차이를 먼저 배제해요.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '코드는 네이티브 버튼 둘만 남긴 가상의 최소 문서입니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 보내지 않는 가상의 제보 초안이에요.', pause: 'short' },
      { text: '정리하면, 원인을 단정하지 않고 관찰과 비교를 적습니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 세 문장 보고로 다시 확인할 수 있을까요?',
        pause: 'think',
      },
      { text: '확인할 방법이 없습니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 과업을 풀 수 있는 최소 자료예요.', pause: 'short' },
      {
        target: 'pre',
        text: '빈 양식은 요약과 발견 두 부분입니다. 먼저 직접 채워 보세요.',
        pause: 'long',
      },
      { text: '채운 예의 값은 모두 가상이고, 미실행이 많이 남아 있어요.', pause: 'short' },
      { text: '반례의 세 문장에는 빌드와 검사 환경, 표본이 빠져 있습니다.', pause: 'short' },
      { text: '정리하면, 결론보다 조건과 근거를 먼저 적어요.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 기대와 미실행, 실제 관찰을 다른 칸에 적습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 확인하지 못한 조합은 잔여 위험으로 적어요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 제한된 표본으로 전체 적합성을 선언하지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 조건과 남은 것을 함께 적습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 사용자입니다. 한 명이 성공하면 모두 괜찮은 걸까요?', pause: 'section' },
    ],
  },
};
