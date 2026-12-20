import type { NarrationScript } from '@it-tech-blog/ui';

/** 23.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '고친 화면이 나아졌다는 것은 어떻게 보일 수 있을까요?',
        pause: 'think',
      },
      { text: '같은 과업을 같은 조건으로 다시 한 기록으로 보입니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 결과와 한계를 기록으로 남길 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 확인한 대상과 조건을 증거 기록으로 묶습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 자동 검사와 직접 조작의 결과를 따로 남겨요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 판정과 한계를 보고서로 잇습니다.',
        pause: 'section',
      },
    ],
    'evidence-record': [
      {
        target: ':scope > h2',
        text: '자, 증거 기록부터 볼게요. 고쳤다는 말은 증거일까요?',
        pause: 'think',
      },
      { text: '아닙니다. 다시 해 본 기록이 증거예요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 확인한 대상 세 가지입니다.',
        pause: 'short',
      },
      { text: '내 수정본, 참조 화면, 교육용 자료는 서로 대신할 수 없어요.', pause: 'short' },
      { text: '출처가 없으면 미확인, 조건이 바뀌면 재검증 필요입니다.', pause: 'short' },
      {
        target: 'pre',
        text: '증거 기록 양식은 비어 있습니다. 잠깐 멈추고 적어 보셔도 좋아요.',
        pause: 'long',
      },
      { target: 'details', text: '작성 예는 펼쳐서 볼 수 있어요.', pause: 'short' },
      { text: '정리하면, 대상이 다르면 증거도 따로 둡니다.', pause: 'section' },
    ],
    'two-checks': [
      {
        target: ':scope > h2',
        text: '자, 검사 두 개입니다. 규칙 검사가 0건이면 신청이 될까요?',
        pause: 'think',
      },
      { text: '알 수 없습니다. 규칙 검사는 과업의 결과를 보지 않아요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 규칙 검사와 행동 검사가 보는 것을 견줍니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 검사를 쓰는 다섯 순서예요.', pause: 'short' },
      { text: '대상의 역할과 개수를 먼저 보고, 이름은 그다음에 봅니다.', pause: 'short' },
      {
        target: 'aside',
        text: '0건은 그 범위, 그 상태, 그 규칙에서의 0건이에요.',
        pause: 'short',
      },
      { text: '정리하면, 두 검사는 서로 다른 것을 잡습니다.', pause: 'section' },
    ],
    'keyboard-and-at': [
      {
        target: ':scope > h2',
        text: '자, 직접 조작입니다. 녹화를 봤다면 확인한 걸까요?',
        pause: 'think',
      },
      { text: '아닙니다. 직접 실행한 것만 실행 기록이에요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 키보드로 확인할 여덟 지점입니다.',
        pause: 'short',
      },
      { text: '취소를 확정하면 초점이 ‘신청 내역’ 제목으로 가는지 봅니다.', pause: 'short' },
      { text: '보조기술은 데스크톱 하나와 모바일 하나를 직접 골라요.', pause: 'short' },
      { text: '문장이 같은지가 아니라, 대상과 동작과 결과와 복구를 기록합니다.', pause: 'short' },
      {
        target: 'pre',
        text: '보조기술 기록은 조합마다 한 장입니다. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      { target: 'aside', text: '기기가 없으면 그 조합만 보류해요.', pause: 'short' },
      { text: '정리하면, 조합마다 따로 적고 못 한 것은 미실행입니다.', pause: 'section' },
    ],
    'report-and-limits': [
      {
        target: ':scope > h2',
        text: '자, 마지막 주제입니다. 한 과업이 통과하면 서비스가 접근 가능할까요?',
        pause: 'think',
      },
      { text: '그렇게 쓸 수 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 한 줄에 한 종류만 적는 네 구분입니다.',
        pause: 'short',
      },
      { text: '확인하지 못한 조항은 추측해 채우지 않아요.', pause: 'short' },
      {
        target: 'pre',
        text: '판정과 후속 조치 양식도 비어 있습니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 기록이 뒷받침하는 문장을 가려 줘요.', pause: 'short' },
      { target: 'aside', text: '미확인은 통과가 아닙니다.', pause: 'short' },
      { text: '정리하면, 판정은 근거와 한계를 함께 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 증거는 대상과 조건과 결과를 묶은 기록입니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 규칙 검사 0건은 과업의 성공이 아니에요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 미확인과 재검증 필요를 통과로 쓰지 않습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 다시 한 기록으로 보입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 마지막 페이지입니다. 처음 보는 요청은 무엇부터 할까요?',
        pause: 'section',
      },
    ],
  },
  en: {
    header: [
      { target: 'h1', text: 'You fixed the screen, and it feels better.', pause: 'short' },
      { text: 'You have probably said “it works now” to a teammate.', pause: 'short' },
      { text: 'But how can you show it?', pause: 'think' },
      { text: 'With a record of the same task, under the same conditions.', pause: 'short' },
      {
        text: 'After this page, you can record both the result and its limits.',
        pause: 'long',
      },
      { target: '#learn-heading', text: 'There are three parts today.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: 'First, you tie the target and its conditions into an evidence record.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: 'Then, you keep automated results and hands-on results apart.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: 'Finally, you carry verdicts and limits into a report.',
        pause: 'section',
      },
    ],
    'evidence-record': [
      { target: ':scope > h2', text: 'Now, the evidence record.', pause: 'short' },
      { text: 'Is saying “it is fixed” evidence?', pause: 'think' },
      { text: 'It is not. A record of doing it again is.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists three targets you can check.',
        pause: 'short',
      },
      {
        text: 'Your fix, the reference screen, and teaching material cannot stand in for each other.',
        pause: 'short',
      },
      {
        text: 'No source means not checked. Changed conditions mean it needs re-verification.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'The evidence record form is blank. Feel free to pause and fill it in.',
        pause: 'long',
      },
      { target: 'details', text: 'A worked example opens when you ask for it.', pause: 'short' },
      { text: 'The point is: a different target gets its own evidence.', pause: 'section' },
    ],
    'two-checks': [
      { target: ':scope > h2', text: 'Now, two checks.', pause: 'short' },
      { text: 'If the rule check reports zero, does registering work?', pause: 'think' },
      {
        text: 'You cannot tell. A rule check does not look at the result of the task.',
        pause: 'short',
      },
      {
        target: 'table',
        text: 'Notice that the first table compares what a rule check and a behavior check look at.',
        pause: 'short',
      },
      { text: 'The second table gives five steps for writing a check.', pause: 'short' },
      {
        text: 'You confirm roles and counts first, and names after that.',
        pause: 'short',
      },
      {
        target: 'aside',
        text: 'Zero means zero in that scope, that state, and those rules.',
        pause: 'short',
      },
      { text: 'The point is: the two checks catch different things.', pause: 'section' },
    ],
    'keyboard-and-at': [
      { target: ':scope > h2', text: 'Now, operating it yourself.', pause: 'short' },
      { text: 'If you watched a recording, did you check it?', pause: 'think' },
      { text: 'You did not. Only what you ran yourself is a run record.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists eight points to check by keyboard.',
        pause: 'short',
      },
      {
        text: 'After confirming the cancellation, see whether focus goes to the Registrations heading.',
        pause: 'short',
      },
      {
        text: 'For assistive technology, you pick one desktop and one mobile device yourself.',
        pause: 'short',
      },
      {
        text: 'You record target, action, result, and recovery, not whether sentences match.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'The assistive technology record is one sheet per combination. Feel free to pause here.',
        pause: 'long',
      },
      { target: 'aside', text: 'Without the device, hold only that combination.', pause: 'short' },
      {
        text: 'The point is: one record per combination, and what you could not do is not run.',
        pause: 'section',
      },
    ],
    'report-and-limits': [
      { target: ':scope > h2', text: 'Now, the last part.', pause: 'short' },
      { text: 'If one task passes, is the service accessible?', pause: 'think' },
      { text: 'You cannot write that.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table has four kinds, one kind per row.',
        pause: 'short',
      },
      { text: 'Clauses you could not check are not filled in by guessing.', pause: 'short' },
      { target: 'pre', text: 'The verdict and follow-up form is blank too.', pause: 'short' },
      {
        text: 'The second table sorts out which sentences your records support.',
        pause: 'short',
      },
      { target: 'aside', text: 'Not checked is not a pass.', pause: 'short' },
      {
        text: 'The point is: a verdict is written with its grounds and its limits.',
        pause: 'section',
      },
    ],
    summary: [
      { target: ':scope > h2', text: 'Now, three things to take away.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: 'One. Evidence is a record tying target, conditions, and result together.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: 'Two. A rule check with zero is not the task succeeding.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: 'Three. Not checked and needs re-verification are never written as a pass.',
        pause: 'short',
      },
      {
        text: 'So, how do you show it? With a record of doing it again. That is the end of this page.',
        pause: 'short',
      },
      {
        text: 'Next is the last page. What do you do first with a request you have never seen?',
        pause: 'section',
      },
    ],
  },
};
