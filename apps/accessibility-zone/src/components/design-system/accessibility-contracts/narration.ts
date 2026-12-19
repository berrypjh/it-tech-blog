import type { NarrationScript } from '@it-tech-blog/ui';

/** 20.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '접근 가능한 버튼이라고 적으면, 다음 사람이 같은 버튼을 만들 수 있을까요?',
        pause: 'think',
      },
      { text: '만들 수 없습니다. 지킬 것이 적혀 있지 않아요.', pause: 'short' },
      { text: '이 페이지를 마치면, 검사할 수 있는 계약 표를 쓸 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 계약의 한 행에 여섯 가지를 적습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 토글과 명령 버튼을 구분해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 정상 경로 밖의 상태와 초점의 복귀를 정합니다.',
        pause: 'section',
      },
    ],
    'contract-row': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 키보드로 조작할 수 있어야 한다는 말은 검사할 수 있을까요?',
        pause: 'think',
      },
      { text: '그대로는 어렵습니다. 어떤 키인지, 무엇이 바뀌는지가 없어요.', pause: 'short' },
      {
        target: 'table',
        text: '계약 표는 의미, 이름, 상태, 키보드, 포커스, 알림 여섯 행입니다.',
        pause: 'short',
      },
      { text: '이름은 두 상태에서 같고, 회차가 드러나요.', pause: 'short' },
      { text: '키보드 행은 Enter와 Space가 한 번에 한 번만 바꾼다고 적습니다.', pause: 'short' },
      { text: '정리하면, 검증 칸이 비어 있으면 지켜졌는지 알 수 없어요.', pause: 'section' },
    ],
    'toggle-or-command': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 켜고 끄는 버튼의 이름은 바뀌어야 할까요?',
        pause: 'think',
      },
      { text: '토글이라면 바뀌지 않습니다.', pause: 'short' },
      { target: 'table', text: '표는 토글과 명령 버튼의 이름과 상태를 견줘요.', pause: 'short' },
      { target: 'pre', text: '세 번째 마크업은 둘을 섞은 잘못된 예입니다.', pause: 'short' },
      {
        target: 'aside',
        text: '눌림 상태가 전한 것을 완료 안내로 다시 내지 않아요.',
        pause: 'short',
      },
      { text: '정리하면, 한 가지 방식을 골라 계약에 적습니다.', pause: 'section' },
    ],
    'states-and-return': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 정상 경로만 적으면 충분할까요?',
        pause: 'think',
      },
      { text: '절반입니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 비활성, 대기, 오류, 재시도, 제거를 따로 적었어요.',
        pause: 'short',
      },
      { text: '대기 중에는 같은 항목의 중복 요청을 막습니다.', pause: 'short' },
      { text: '항목이 사라지면 초점은 이웃 항목이나 목록의 제목으로 가요.', pause: 'short' },
      { text: '정리하면, 해당 없는 상태도 해당 없음으로 적어 둡니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 계약의 한 행은 입력과 변화, 초점, 검증을 담습니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 토글은 이름이 그대로이고 눌림 상태가 바뀌어요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 안내를 겹치지 않고 초점이 갈 곳을 적어 둡니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 검사할 수 있는 문장으로 적어야 합니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 토큰입니다. 토큰 이름이 primary면 대비도 충분할까요?', pause: 'section' },
    ],
  },
};
