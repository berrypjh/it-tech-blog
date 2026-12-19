import type { Locale } from '@it-tech-blog/preferences';

import type { ConditionField, Difference, Outcome, Source } from '../model';

export type DemoContent = {
  practice: string;
  instructions: string;
  common: string;
  task: string;
  taskHint: string;
  tasks: string[];
  start: string;
  startHint: string;
  expected: string;
  condition: (letter: string) => string;
  fields: Record<ConditionField, string>;
  hints: Partial<Record<ConditionField, string>>;
  notRunHint: string;
  choose: string;
  sources: Record<Exclude<Source, ''>, string>;
  outcomes: Record<Exclude<Outcome, ''>, string>;
  difference: string;
  differenceHint: string;
  differences: Record<Exclude<Difference, ''>, string>;
  notCompared: string;
  submit: string;
  reset: string;
  confirm: string;
  cancel: string;
  erase: string;
  errorTitle: (n: number) => string;
  needText: string;
  needChoice: string;
  done: string;
  erased: string;
  summaryTitle: string;
  staleTitle: string;
  stale: string;
  copyHint: string;
  summaryHead: string;
  empty: string;
  unchosen: string;
  differenceHead: string;
  reveal: string;
  solutionNote: string;
  solution: string;
};

export const content: Record<Locale, DemoContent> = {
  ko: {
    practice: '실습',
    instructions:
      '한 과업을 두 조건에서 한 기록을 적고 ‘기록 정리’를 누르세요. 한쪽만 했다면 다른 쪽은 미실행으로 고르고 사유만 적어도 됩니다. 실제 개인정보나 원문 로그는 적지 마세요. 입력은 어디에도 보내거나 저장하지 않으며, 페이지를 떠나거나 새로 고치면 사라집니다.',
    common: '공통',
    task: '과업',
    taskHint: '두 조건에서 같은 과업 하나를 고릅니다.',
    tasks: [
      'T1 · 03.5 배송 메모 예제 읽기',
      'T2 · 11.3 오류 요약에서 칸으로 가서 고치기',
      'T3 · 14.3 도시 검색에서 후보 확정하기',
      'T4 · 15.5 B를 아래로 옮겼다가 되돌리기',
      'T5 · 16.8 좌석 수 저장과 실패 복구',
      'T6 · 17.2 프레임에 들어갔다 나오기',
    ],
    start: '출발 상태',
    startHint: '두 조건에서 같게 맞춘 시작 지점과 값. 달랐다면 다시 맞춘 뒤 적습니다.',
    expected: '기대하는 의미와 동작',
    condition: (letter) => `조건 ${letter}`,
    fields: {
      source: '출처',
      environment: '환경',
      steps: '단계',
      observed: '관찰',
      outcome: '과업 결과',
      help: '도움 · 복구',
      impact: '영향',
      next: '가설 · 담당 · 다음 재검사',
      reason: '미실행 사유와 다음 시도',
    },
    hints: {
      environment: '운영체제 · 브라우저 · 보조기술과 버전, 모드 · 설정, 입력 장치.',
      observed: '화면, DOM, 접근성 정보, 발화나 점자, 실제 행동을 줄을 나눠 적습니다.',
      help: '혼자 끝냈는지, 누가 무엇을 알려 줬는지, 어떻게 되돌렸는지.',
      next: '원인은 가설이라고 밝혀 적습니다.',
    },
    notRunHint: '이 조건의 관찰 칸은 숨겨지고, 정리한 글에도 들어가지 않습니다.',
    choose: '고르세요',
    sources: {
      direct: '직접 관찰',
      report: '제보 (재현 미확인)',
      teaching: '교육 사례',
      notRun: '미실행',
    },
    outcomes: {
      done: '독립 완료',
      assisted: '우회 · 지원 필요',
      failed: '실패',
      held: '판정 보류',
    },
    difference: '두 조건의 차이',
    differenceHint: '두 조건이 모두 실행된 기록일 때 고릅니다.',
    differences: {
      wording: '표현만 다름',
      information: '필수 정보 누락 · 오류',
      operation: '조작 문제',
      none: '차이 없음',
      unknown: '불명',
    },
    notCompared: '비교하지 않음 (실행하지 않은 조건이 있음)',
    submit: '기록 정리',
    reset: '초기화',
    confirm: '입력한 기록과 정리한 글을 모두 지울까요?',
    cancel: '취소',
    erase: '모두 지우기',
    errorTitle: (n) => `채울 칸이 ${n}개 있습니다`,
    needText: '이 칸을 채워 주세요.',
    needChoice: '하나를 골라 주세요.',
    done: '기록을 정리했습니다. 아래 글을 직접 선택해 복사하세요. 이 사이트에는 저장되지 않습니다.',
    erased: '입력과 정리한 글을 모두 지웠습니다.',
    summaryTitle: '정리한 기록 (일반 텍스트)',
    staleTitle: '이전에 정리한 기록 (수정 전 내용)',
    stale:
      '정리한 뒤에 칸을 고쳤습니다. 아래 글은 고치기 전 내용입니다. ‘기록 정리’를 다시 누르세요.',
    copyHint: '글을 직접 선택해 메모 앱 등에 붙여 넣으세요.',
    summaryHead: '[결함 보고 초안]',
    empty: '적지 않음',
    unchosen: '고르지 않음',
    differenceHead: '[차이]',
    reveal: '풀이 보기',
    solutionNote:
      '가상 사례 B를 이 양식으로 적은 예입니다. 실제 제품의 결과나 실제 발화가 아닙니다. 풀이를 열고 닫아도 위에 적은 기록은 바뀌지 않습니다.',
    solution: `[결함 보고 초안]
과업: T5 · 16.8 좌석 수 저장과 실패 복구
출발 상태: S17 확정값 15. 요청 A · B를 거쳐 표시 20, 요청 C(22)가 실패한 직후
기대하는 의미와 동작: 저장 실패를 알 수 있고, 어느 칸의 오류인지 알고, 초안 22로 다시 시도할 수 있다

[조건 A]
출처: 교육 사례
환경: 키보드만, 보조기술 없음 (가상의 조건)
단계: 22를 넣고 저장 → 가상 서버에서 C 실패 → 다시 시도
관찰: 화면에 표시 20, 입력 칸에 22, 오류 글이 칸 아래에 보임
과업 결과: 독립 완료
도움 · 복구: 도움 없이 다시 시도해 22로 저장
영향: 적지 않음
가설 · 담당 · 다음 재검사: 적지 않음

[조건 B]
출처: 교육 사례
환경: 화면 낭독기 조합 (가상의 조건, 제품을 정하지 않음)
단계: 조건 A와 같음
관찰: 화면과 DOM에는 표시 20과 초안 22가 남아 있음. 오류를 찾지 못했고 어느 칸의 것인지 알 수 없었음
과업 결과: 우회 · 지원 필요
도움 · 복구: 관찰자가 오류가 좌석 칸에 있다고 알려 준 뒤에 고침
영향: 저장이 실패한 줄 모르고 떠날 수 있음
가설 · 담당 · 다음 재검사: 가설: 오류 글과 칸의 연결 또는 초점 위치. 초점, 오류 연결, 접근성 정보를 확인하고 다른 조합에서 다시 봄

[차이]
두 조건의 차이: 필수 정보 누락 · 오류`,
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Write the record of one task under two conditions and press “Tidy the record”. If you did only one, choose not run for the other and write just the reason. Do not write real personal data or raw logs. Nothing you type is sent or stored, and it is gone when you leave or reload the page.',
    common: 'Common',
    task: 'Task',
    taskHint: 'Choose one task, the same for both conditions.',
    tasks: [
      'T1 · 03.5 Reading the delivery note example',
      'T2 · 11.3 Going from the error summary to a field and fixing it',
      'T3 · 14.3 Confirming a suggestion in the city search',
      'T4 · 15.5 Moving B down and putting it back',
      'T5 · 16.8 Saving the seat count and recovering from failure',
      'T6 · 17.2 Entering and leaving the frame',
    ],
    start: 'Starting state',
    startHint:
      'The starting point and values made the same for both conditions. If they differed, write after matching them again.',
    expected: 'Expected meaning and behavior',
    condition: (letter) => `Condition ${letter}`,
    fields: {
      source: 'Source',
      environment: 'Environment',
      steps: 'Steps',
      observed: 'Observation',
      outcome: 'Task outcome',
      help: 'Help and recovery',
      impact: 'Impact',
      next: 'Hypothesis, owner, next retest',
      reason: 'Reason for not running and next attempt',
    },
    hints: {
      environment:
        'Operating system, browser, assistive technology and versions, mode and settings, input device.',
      observed:
        'Write the screen, the DOM, accessibility information, speech or braille, and actual behavior on separate lines.',
      help: 'Whether you finished alone, who told you what, and how you recovered.',
      next: 'State a cause as a hypothesis.',
    },
    notRunHint:
      'The observation fields of this condition are hidden and do not go into the tidied text.',
    choose: 'Choose one',
    sources: {
      direct: 'Direct observation',
      report: 'Report (not reproduced)',
      teaching: 'Teaching case',
      notRun: 'Not run',
    },
    outcomes: {
      done: 'Completed independently',
      assisted: 'Workaround or help needed',
      failed: 'Failed',
      held: 'Verdict held',
    },
    difference: 'Difference between the two conditions',
    differenceHint: 'Choose when both conditions are records of something that was run.',
    differences: {
      wording: 'Wording only',
      information: 'Required information missing or wrong',
      operation: 'Operation problem',
      none: 'No difference',
      unknown: 'Unknown',
    },
    notCompared: 'Not compared (a condition was not run)',
    submit: 'Tidy the record',
    reset: 'Reset',
    confirm: 'Erase everything you typed and the tidied text?',
    cancel: 'Cancel',
    erase: 'Erase all',
    errorTitle: (n) => (n === 1 ? '1 field to fill in' : `${n} fields to fill in`),
    needText: 'Fill in this field.',
    needChoice: 'Choose one.',
    done: 'The record is tidied. Select the text below yourself to copy it. It is not stored on this site.',
    erased: 'Everything you typed and the tidied text were erased.',
    summaryTitle: 'Tidied record (plain text)',
    staleTitle: 'Previously tidied record (before your edits)',
    stale:
      'You edited a field after tidying. The text below is from before the edit. Press “Tidy the record” again.',
    copyHint: 'Select the text yourself and paste it into a notes app or similar.',
    summaryHead: '[Defect report draft]',
    empty: 'not written',
    unchosen: 'not chosen',
    differenceHead: '[Difference]',
    reveal: 'Show the solution',
    solutionNote:
      'Fictional case B written in this form. It is not a real product result or real speech. Opening and closing the solution does not change the record you wrote above.',
    solution: `[Defect report draft]
Task: T5 · 16.8 Saving the seat count and recovering from failure
Starting state: S17 confirmed value 15. After requests A and B the display shows 20, and request C (22) has just failed
Expected meaning and behavior: The save failure can be known, which field the error belongs to can be known, and the draft 22 can be retried

[Condition A]
Source: Teaching case
Environment: Keyboard only, no assistive technology (a fictional condition)
Steps: Enter 22 and save → fail C on the simulated server → retry
Observation: The screen shows 20, the field holds 22, and the error text is visible under the field
Task outcome: Completed independently
Help and recovery: Retried without help and saved 22
Impact: not written
Hypothesis, owner, next retest: not written

[Condition B]
Source: Teaching case
Environment: A screen reader combination (a fictional condition; no product is named)
Steps: Same as condition A
Observation: The screen and DOM still hold display 20 and draft 22. The error could not be found, and which field it belonged to could not be known
Task outcome: Workaround or help needed
Help and recovery: Fixed after the observer said the error was on the seat field
Impact: A user may leave without knowing the save failed
Hypothesis, owner, next retest: Hypothesis: the link between the error text and the field, or the focus position. Check focus, the error link, and accessibility information, and look again in another combination

[Difference]
Difference between the two conditions: Required information missing or wrong`,
  },
};
