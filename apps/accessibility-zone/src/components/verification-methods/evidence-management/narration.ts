import type { NarrationScript } from '@it-tech-blog/ui';

/** 19.6 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '고치지 않기로 한 결함의 검사 결과를 통과로 바꿔도 될까요?',
        pause: 'think',
      },
      { text: '바꾸지 않습니다. 결과와 처리 방침은 다른 기록이에요.', pause: 'short' },
      { text: '이 페이지를 마치면, 수정 전후의 근거를 한 묶음으로 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, ACT 규칙 하나를 읽고 다섯 결과를 구분합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 오탐 주장과 예외, 유예를 나눠 적어요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 음소거 버튼의 수정 전후 근거를 묶습니다.',
        pause: 'section',
      },
    ],
    'act-rule': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 규칙을 통과했다는 말은 무슨 뜻일까요?',
        pause: 'think',
      },
      { text: '규칙이 정한 대상이 규칙의 기대를 충족했다는 뜻이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표는 적용성과 기대, 가정, 매핑을 버튼 이름 규칙에 대어 봅니다.',
        pause: 'short',
      },
      { text: '이 규칙은 버튼의 이름이 빈 문자열이 아닌지만 봐요.', pause: 'short' },
      { text: '통과는 성공 기준에 추가 검사가 필요하다는 뜻으로 매핑됩니다.', pause: 'short' },
      { text: '정리하면, 한 규칙이 성공 기준 전체를 대신하지 않아요.', pause: 'section' },
    ],
    'five-outcomes': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 위반 목록에 없으면 모두 같은 결과일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 결과는 다섯 가지예요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 통과, 실패, 해당 없음, 판단 불가, 미검사의 사례입니다.',
        pause: 'short',
      },
      { text: 'B는 이름이 있어 통과지만, 눌러도 바뀌지 않아요.', pause: 'short' },
      { text: '두 번째 표는 ACT 원문과 도구 출력, 팀의 기록을 나눕니다.', pause: 'short' },
      { target: 'aside', text: 'axe의 incomplete는 조사의 출발점이에요.', pause: 'short' },
      { text: '정리하면, 대상 없음과 판단 불가, 미검사를 섞지 않습니다.', pause: 'section' },
    ],
    'false-positives-and-waivers': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 오탐이라는 말로 결과를 지워도 될까요?',
        pause: 'think',
      },
      { text: '먼저 다시 확인합니다.', pause: 'short' },
      { text: '적용 조건과 버전, 원본 마크업, 계산값, 최소 재현 순서로 봐요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 잘못된 검사 구현, 실제 결함, 판정 보류의 세 갈래입니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 규범의 예외와 팀의 유예를 견줘요.', pause: 'short' },
      { text: '유예해도 원래 결과는 실패로 남습니다.', pause: 'short' },
      { text: '정리하면, 규칙 전체를 끄거나 통째로 빼지 않아요.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 두 번의 수정에서 무엇이 달라졌을까요?',
        pause: 'think',
      },
      { text: '첫 수정은 이름을, 둘째 수정은 키로 상태 변경을 보완했어요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 둘째 수정은 이름 규칙의 결과가 그대로입니다.',
        pause: 'short',
      },
      { text: '그래서 규칙의 전후와 동작의 전후를 따로 적어요.', pause: 'short' },
      { target: 'pre', text: '빈 양식은 복사해서 메모에 붙여 쓸 수 있습니다.', pause: 'short' },
      { text: '잠깐 멈추고 근거 묶음을 직접 적어 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 같은 조건으로 견주고 미실행은 사유와 함께 남깁니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 규칙의 범위를 읽고 다섯 결과를 구분합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '둘째, 예외와 유예는 다르고 유예해도 실패는 남아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 수정 전후를 같은 조건으로 견줘 한 묶음으로 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 통과로 바꾸지 않습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 계약입니다. 접근 가능한 버튼이라는 말로 충분할까요?', pause: 'section' },
    ],
  },
};
