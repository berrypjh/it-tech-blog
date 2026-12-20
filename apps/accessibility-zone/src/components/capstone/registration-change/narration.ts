import type { NarrationScript } from '@it-tech-blog/ui';

/**
 * 23.4 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다.
 * 변경 요청의 내용은 말하지 않는다. 요청은 듣는 사람이 직접 열어 읽는다.
 */
export const narration: NarrationScript = {
  ko: {
    header: [
      { target: 'h1', text: '고친 화면은 다음 변경에서도 그대로일까요?', pause: 'think' },
      { text: '지켜야 할 것을 적고 검사로 묶어 둬야 그대로입니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 처음 보는 변경도 근거로 해결해 인계할 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 계약을 적고 회귀 검사를 입증합니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 처음 보는 변경 요청을 직접 열어 해결해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 여덟 제출물을 검토해 인계합니다.',
        pause: 'section',
      },
    ],
    'component-contract': [
      {
        target: ':scope > h2',
        text: '자, 계약부터 볼게요. 바꾸는 사람은 무엇을 다시 확인해야 할까요?',
        pause: 'think',
      },
      { text: '계약에 적힌 것입니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 회차 선택과 신청 확인이 지켜야 할 여섯 항목이에요.',
        pause: 'short',
      },
      { text: '회차는 이름이 같을 수 있어서 번호로 구별합니다.', pause: 'short' },
      { text: '두 번째 표는 두 화면의 책임과 계약을 어긴 예를 견줘요.', pause: 'short' },
      {
        target: 'pre',
        text: '변경 영향 기록에는 역할마다 확인할 것과 되돌리는 방법을 적습니다.',
        pause: 'short',
      },
      { text: '정리하면, 계약은 다음에 바꾸는 사람을 위한 기록입니다.', pause: 'section' },
    ],
    'regression-proof': [
      {
        target: ':scope > h2',
        text: '자, 회귀 검사입니다. 통과하는 검사는 믿을 수 있을까요?',
        pause: 'think',
      },
      { text: '아직 모릅니다. 아무것도 보지 않는 검사도 통과해요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 검사를 입증하는 네 단계와 대조군입니다.',
        pause: 'short',
      },
      { text: '결함에서 실패하고, 수정에서 통과해야 해요.', pause: 'short' },
      { text: '결함 하나를 다시 넣으면 그 검사만 실패하고, 복구하면 통과합니다.', pause: 'short' },
      {
        target: 'pre',
        text: '결함은 내 수정본의 복사본에만 넣습니다. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      { target: 'aside', text: '로그를 받기 전에는 미실행이에요.', pause: 'short' },
      { text: '정리하면, 검사는 실패해 본 뒤에야 믿을 수 있습니다.', pause: 'section' },
    ],
    'unknown-change': [
      {
        target: ':scope > h2',
        text: '자, 처음 보는 변경 요청입니다. 요청을 열기 전에 할 일이 있을까요?',
        pause: 'think',
      },
      { text: '있습니다. 기존 과업의 기대와 근거를 먼저 적어요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 요청을 다루는 다섯 순서입니다.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '요청을 열기 전 기록부터 채워 보세요. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      { text: '그다음 실습에서 요청 한 장을 직접 골라 엽니다.', pause: 'short' },
      { text: '요청을 읽은 것과 구현해 확인한 것은 다른 일이에요.', pause: 'short' },
      { text: '정리하면, 먼저 적고, 열고, 부족함을 확인한 뒤에 바꿉니다.', pause: 'section' },
    ],
    'final-task': [
      {
        target: ':scope > h2',
        text: '자, 최종 과업입니다. 인계는 언제 끝날까요?',
        pause: 'think',
      },
      { text: '다른 사람이 기록만 보고 다시 할 수 있을 때입니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 여덟 제출물과 검토할 물음이에요.',
        pause: 'short',
      },
      { text: '제출물마다 제출, 보완, 미확인 가운데 하나로 검토합니다.', pause: 'short' },
      {
        target: 'pre',
        text: '인계 검토표는 비어 있어요. 잠깐 멈추고 채워 보셔도 좋습니다.',
        pause: 'long',
      },
      { text: '두 번째 표는 보완이 필요할 때 돌아갈 곳입니다.', pause: 'short' },
      { target: 'aside', text: '완주는 버튼이나 점수로 정해지지 않아요.', pause: 'short' },
      { text: '정리하면, 미확인은 숨기지 않고 그대로 인계합니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 지켜야 할 것을 계약으로 적고 검사를 입증합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 처음 보는 요청은 기존 기대를 먼저 적고 시작해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 인계는 다른 사람이 다시 확인할 수 있을 때 끝납니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 적고 검사로 묶어야 그대로입니다.',
        pause: 'short',
      },
      { text: '이 페이지는 여기까지예요. 이 과정의 마지막 페이지입니다.', pause: 'section' },
    ],
  },
  en: {
    header: [
      { target: 'h1', text: 'You fixed it, and the checks pass.', pause: 'short' },
      { text: 'You have probably seen a fix quietly break a month later.', pause: 'short' },
      { text: 'So will it stay fixed at the next change?', pause: 'think' },
      { text: 'Only if what must hold is written down and tied to checks.', pause: 'short' },
      {
        text: 'After this page, you can resolve a change you have never seen, with evidence, and hand it over.',
        pause: 'long',
      },
      { target: '#learn-heading', text: 'There are three parts today.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: 'First, you write a contract and prove the regression checks.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: 'Then, you open a change request you have not seen and resolve it.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: 'Finally, you review eight submissions and hand them over.',
        pause: 'section',
      },
    ],
    'component-contract': [
      { target: ':scope > h2', text: 'Now, the contract.', pause: 'short' },
      { text: 'What should the next person check again?', pause: 'think' },
      { text: 'What the contract says.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table has six items the session choice and confirmation must keep.',
        pause: 'short',
      },
      {
        text: 'Session names can be the same, so sessions are told apart by number.',
        pause: 'short',
      },
      {
        text: 'The second table compares the responsibilities of the two screens with examples of breaking them.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'The change impact record holds what each role checks, and how to roll back.',
        pause: 'short',
      },
      {
        text: 'The point is: a contract is a record for whoever changes it next.',
        pause: 'section',
      },
    ],
    'regression-proof': [
      { target: ':scope > h2', text: 'Now, regression checks.', pause: 'short' },
      { text: 'Can you trust a check that passes?', pause: 'think' },
      { text: 'Not yet. A check that looks at nothing passes too.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table gives four steps that prove a check, plus a control.',
        pause: 'short',
      },
      { text: 'It must fail on the defect and pass on the fix.', pause: 'short' },
      {
        text: 'Put one defect back and only that check fails. Restore it, and it passes.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'The defect goes only into a copy of your fix. Feel free to pause here.',
        pause: 'long',
      },
      { target: 'aside', text: 'Before a log is received, it is not run.', pause: 'short' },
      {
        text: 'The point is: you can trust a check only after you have seen it fail.',
        pause: 'section',
      },
    ],
    'unknown-change': [
      { target: ':scope > h2', text: 'Now, a change request you have not seen.', pause: 'short' },
      { text: 'Is there something to do before opening it?', pause: 'think' },
      {
        text: 'There is. You write down the expectations of the existing task, with their grounds.',
        pause: 'short',
      },
      {
        target: 'table',
        text: 'Notice that the first table gives five steps for handling a request.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'Fill in the record before opening a request first. Feel free to pause here.',
        pause: 'long',
      },
      {
        text: 'Then, in the exercise, you choose one request and open it yourself.',
        pause: 'short',
      },
      {
        text: 'Reading a request is different from implementing it and confirming it.',
        pause: 'short',
      },
      {
        text: 'The point is: write first, open, check what is lacking, and only then change.',
        pause: 'section',
      },
    ],
    'final-task': [
      { target: ':scope > h2', text: 'Now, the final task.', pause: 'short' },
      { text: 'When is a handover finished?', pause: 'think' },
      { text: 'When someone else can do it again from the record alone.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists eight submissions with a review question for each.',
        pause: 'short',
      },
      {
        text: 'You review each one as submitted, to improve, or not checked.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'The handover review sheet is blank. Feel free to pause and fill it in.',
        pause: 'long',
      },
      {
        text: 'The second table shows where to go back when something needs improving.',
        pause: 'short',
      },
      { target: 'aside', text: 'Finishing is not decided by a button or a score.', pause: 'short' },
      {
        text: 'The point is: not checked is handed over as it is, not hidden.',
        pause: 'section',
      },
    ],
    summary: [
      { target: ':scope > h2', text: 'Now, three things to take away.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: 'One. Write what must hold as a contract, and prove the checks.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: 'Two. For a request you have not seen, start by writing the existing expectations.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: 'Three. A handover ends when someone else can check it again.',
        pause: 'short',
      },
      {
        text: 'So, will it stay fixed? Only when it is written down and tied to checks.',
        pause: 'short',
      },
      {
        text: 'That is the end of this page, and the last page of this course.',
        pause: 'section',
      },
    ],
  },
};
