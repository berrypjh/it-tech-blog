import type { NarrationScript } from '@it-tech-blog/ui';

/**
 * 23.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다.
 * 관찰 사실까지만 말하고, 원인이나 고칠 곳은 말하지 않는다.
 */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '원인을 모르는 제보를 받으면, 무엇부터 적어야 할까요?',
        pause: 'think',
      },
      { text: '원인이 아니라 성공 조건부터 적습니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 고치기 전에 재현 계획을 세울 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 제보를 읽고 성공 조건을 적습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 상황 기록에서 관찰 사실만 골라요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 범위를 정하고 가설 두 개를 적습니다.',
        pause: 'section',
      },
    ],
    'task-brief': [
      {
        target: ':scope > h2',
        text: '자, 과제를 볼게요. 제보에 원인이 적혀 있을까요?',
        pause: 'think',
      },
      { text: '적혀 있지 않습니다. 제보는 겪은 일입니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 가상의 문화센터 신청 과정과 데이터예요.',
        pause: 'short',
      },
      { text: '이름이 같은 회차가 오전과 오후에 하나씩 있습니다.', pause: 'short' },
      { text: '목표는 오후 회차 한 건만 현장 방식으로 신청하는 것이에요.', pause: 'short' },
      { text: '제보는 두 건입니다.', pause: 'flow' },
      { text: '하나는 오후를 골랐는데 다른 시간이 보인다는 것,', pause: 'flow' },
      { text: '다른 하나는 다시 신청하니 넣은 정보가 사라졌다는 것입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '기록을 열기 전에, 네 칸을 먼저 적어 보세요. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      { text: '정리하면, 원인보다 성공 조건을 먼저 적습니다.', pause: 'section' },
    ],
    'situation-records': [
      {
        target: ':scope > h2',
        text: '자, 상황 기록입니다. 이 기록으로 원인까지 알 수 있을까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 한 일과 그때 보인 것만 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 두 기록의 공통 조건입니다.',
        pause: 'short',
      },
      { text: '기기와 브라우저, 보조기술은 기록에 없어요.', pause: 'short' },
      {
        target: 'details',
        text: '상황 기록 1은 회차 찾기를 다섯 시점으로 적었습니다.',
        pause: 'short',
      },
      { text: '상황 기록 2는 신청과 제출을 네 시점으로 적었어요.', pause: 'short' },
      { text: '두 기록을 펼쳐, 관찰 사실만 골라 적어 보세요.', pause: 'long' },
      {
        target: 'aside',
        text: '기록에 없는 칸은 짐작으로 채우지 않습니다.',
        pause: 'short',
      },
      { text: '정리하면, 기록에 없는 것은 확인할 항목으로 옮깁니다.', pause: 'section' },
    ],
    'scope-and-plan': [
      {
        target: ':scope > h2',
        text: '자, 계획을 적을 차례입니다. 가설은 하나면 충분할까요?',
        pause: 'think',
      },
      { text: '충분하지 않습니다. 두 개를 적습니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 범위에서 정할 여섯 가지예요.',
        pause: 'short',
      },
      { text: '포함하는 단계와 기준, 그리고 환경과 그 근거를 적습니다.', pause: 'short' },
      {
        target: 'pre',
        text: '빈 기록을 복사해 채워 보세요. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      {
        target: 'aside',
        text: '가설마다 그 가설을 버리게 할 관찰을 옆에 적어요.',
        pause: 'short',
      },
      {
        target: 'details',
        text: '채운 예는 이 과제와 무관한 다른 사건으로 실었습니다.',
        pause: 'short',
      },
      { text: '정리하면, 확인하지 못한 조건은 미실행으로 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 제보는 겪은 일이고 원인이 아닙니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '둘째, 기록에서는 한 일과 보인 것만 골라요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: '셋째, 가설 두 개와 반증할 관찰을 함께 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 성공 조건부터 적습니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 직접 고칠 차례입니다. 풀이를 읽으면 고칠 수 있을까요?',
        pause: 'section',
      },
    ],
  },
  en: {
    header: [
      {
        target: 'h1',
        text: 'A report says something is wrong. It does not say why.',
        pause: 'short',
      },
      { text: 'You have probably wanted to start fixing right away.', pause: 'short' },
      { text: 'So what do you write down first?', pause: 'think' },
      { text: 'Not the cause. The success conditions.', pause: 'short' },
      {
        text: 'After this page, you can write a reproduction plan before you fix anything.',
        pause: 'long',
      },
      { target: '#learn-heading', text: 'There are three parts today.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: 'First, you read the reports and write the success conditions.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: 'Then, you pick only the observed facts from the situation records.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: 'Finally, you set the scope and write two hypotheses.',
        pause: 'section',
      },
    ],
    'task-brief': [
      { target: ':scope > h2', text: 'Now, the task.', pause: 'short' },
      { text: 'Does a report tell you the cause?', pause: 'think' },
      { text: 'It does not. A report is what someone went through.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists a fictional culture center registration process and its data.',
        pause: 'short',
      },
      {
        text: 'Two sessions have the same name. One is in the morning, one in the afternoon.',
        pause: 'short',
      },
      {
        text: 'The goal is to register for the afternoon session only, by the on-site method.',
        pause: 'short',
      },
      { text: 'Two reports came in.', pause: 'short' },
      {
        text: 'One says the afternoon was chosen but a different time is showing.',
        pause: 'short',
      },
      {
        text: 'The other says the information entered at first was gone on registering again.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'Before opening the records, write the four cells. Feel free to pause here.',
        pause: 'long',
      },
      { text: 'The point is: success conditions come before causes.', pause: 'section' },
    ],
    'situation-records': [
      { target: ':scope > h2', text: 'Now, the situation records.', pause: 'short' },
      { text: 'Can these records tell you the cause?', pause: 'think' },
      {
        text: 'They cannot. They hold what was done and what the screen showed then.',
        pause: 'short',
      },
      {
        target: 'table',
        text: 'Notice that the first table gives the conditions both records share.',
        pause: 'short',
      },
      {
        text: 'The device, browser, and assistive technology are not in the records.',
        pause: 'short',
      },
      {
        target: 'details',
        text: 'Situation record 1 follows finding a session over five points.',
        pause: 'short',
      },
      {
        text: 'Situation record 2 follows registration and submission over four points.',
        pause: 'short',
      },
      { text: 'Open both, and pick out only the observed facts.', pause: 'long' },
      {
        target: 'aside',
        text: 'A cell that is missing from the record is not filled by guessing.',
        pause: 'short',
      },
      {
        text: 'The point is: what the record lacks becomes an item to check.',
        pause: 'section',
      },
    ],
    'scope-and-plan': [
      { target: ':scope > h2', text: 'Now, the plan.', pause: 'short' },
      { text: 'Is one hypothesis enough?', pause: 'think' },
      { text: 'It is not. You write two.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists six things to set in the scope.',
        pause: 'short',
      },
      {
        text: 'You write the steps included, the reference, and the environments with their grounds.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'Copy the blank record and fill it in. Feel free to pause here.',
        pause: 'long',
      },
      {
        target: 'aside',
        text: 'Next to each hypothesis, write the observation that would make you drop it.',
        pause: 'short',
      },
      {
        target: 'details',
        text: 'The filled example uses a different case, unrelated to this task.',
        pause: 'short',
      },
      {
        text: 'The point is: a condition you did not check is written as not run.',
        pause: 'section',
      },
    ],
    summary: [
      { target: ':scope > h2', text: 'Now, three things to take away.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: 'One. A report is what someone went through, not a cause.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: 'Two. From a record, pick only what was done and what was shown.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(4)',
        text: 'Three. Write two hypotheses, each with the observation that refutes it.',
        pause: 'short',
      },
      {
        text: 'So, what do you write first? The success conditions. That is the end of this page.',
        pause: 'short',
      },
      {
        text: 'Next, you fix it yourself. Does reading a solution mean you can fix it?',
        pause: 'section',
      },
    ],
  },
};
