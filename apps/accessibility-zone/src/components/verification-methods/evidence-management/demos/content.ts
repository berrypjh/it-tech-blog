import type { Field, Manual, Outcome } from '../model';

export type DemoContent = {
  practice: string;
  instructions: string;
  fields: Record<Field, string>;
  hints: Partial<Record<Field, string>>;
  groups: { common: string; rule: string; action: string; manual: string; open: string };
  outcomes: Record<Exclude<Outcome, ''>, string>;
  manuals: Record<Exclude<Manual, ''>, string>;
  choose: string;
  unchosen: string;
  empty: string;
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
  summaryHead: string;
  summaryTitle: string;
  staleTitle: string;
  stale: string;
  copyHint: string;
  reveal: string;
  solutionNote: string;
  solution: string;
};

export const content: Record<'ko' | 'en', DemoContent> = {
  ko: {
    practice: '실습',
    instructions:
      '수정 전과 후를 같은 조건으로 견준 근거를 적고 “근거 정리”를 누르세요. 입력한 내용은 어디에도 보내거나 저장하지 않습니다.',
    fields: {
      task: '공통 과업',
      context: '빌드 · 환경 · 대상 · 시점',
      ruleBefore: '규칙 결과 — 수정 전',
      ruleAfter: '규칙 결과 — 수정 후',
      actionBefore: '동작 관찰 — 수정 전',
      actionAfter: '동작 관찰 — 수정 후',
      manual: '수동 · 보조기술 점검',
      manualResult: '수동 · 보조기술 결과',
      manualReason: '미실행 사유와 다음 시도',
      open: '미확인 · 오탐 근거 · 예외나 유예',
      owner: '재검사 소유자와 조건',
    },
    hints: {
      context: '수정 전과 후에 같게 맞춘 것을 적습니다. 다른 것이 있었다면 그것도 적습니다.',
      ruleBefore: '어느 규칙의 결과인지는 아래 동작 칸이 아니라 빌드 · 환경 칸에 적습니다.',
      actionBefore: '누른 키와 그 뒤에 읽은 값을 적습니다. 원인은 적지 않습니다.',
      manualReason: '미실행은 통과도 실패도 아닙니다.',
      open: '없으면 비워 둡니다. 유예가 있다면 대상 · 영향 · 대안 · 만료를 적습니다.',
    },
    groups: {
      common: '공통 조건',
      rule: '규칙',
      action: '동작',
      manual: '수동과 보조기술',
      open: '남은 것',
    },
    outcomes: {
      passed: '통과',
      failed: '실패',
      inapplicable: '해당 없음',
      cantTell: '판단 불가',
      untested: '미검사',
    },
    manuals: { done: '실행함', notRun: '미실행' },
    choose: '선택하세요',
    unchosen: '(고르지 않음)',
    empty: '(없음)',
    submit: '근거 정리',
    reset: '초기화',
    confirm: '입력한 근거와 정리한 글을 모두 지울까요?',
    cancel: '취소',
    erase: '모두 지우기',
    errorTitle: (n) => `채울 칸이 ${n}개 있습니다`,
    needText: '내용을 적어 주세요.',
    needChoice: '하나를 골라 주세요.',
    done: '근거를 정리했습니다. 아래 글을 직접 선택해 복사하세요. 이 사이트에는 저장되지 않습니다.',
    erased: '입력과 정리한 글을 모두 지웠습니다.',
    summaryHead: '[수정 전후 근거 묶음]',
    summaryTitle: '정리한 근거 (일반 텍스트)',
    staleTitle: '이전에 정리한 근거 (수정 전 내용)',
    stale: '아래 글은 고치기 전의 내용입니다. “근거 정리”를 다시 눌러야 지금 입력이 반영됩니다.',
    copyHint: '글을 직접 선택해 복사하세요.',
    reveal: '풀이 보기',
    solutionNote:
      '아래는 B에서 C로 고친 경우의 예시 풀이입니다. 교육용이며 실제로 실행해 얻은 결과가 아닙니다. 여러분의 입력과 섞이지 않습니다.',
    solution: `[수정 전후 근거 묶음] (예시 풀이)
공통 과업: 키보드로 S17 알림의 음소거를 켠다
빌드 · 환경 · 대상 · 시점: 수정 전은 B, 수정 후는 C. 같은 최소 문서, 같은 브라우저와 버전, 같은 날. 대상은 “S17 알림 음소거” 버튼. 규칙은 button-name 하나
규칙 결과 — 수정 전: 통과
규칙 결과 — 수정 후: 통과
동작 관찰 — 수정 전: Tab으로 도달. Enter 뒤 aria-pressed가 false 그대로
동작 관찰 — 수정 후: Tab으로 도달. Enter 뒤 aria-pressed가 true, 상태 문구가 음소거 적용, 초점은 버튼에 남음
수동 · 보조기술 점검: 미실행
미실행 사유와 다음 시도: 화면 낭독기 조합을 아직 정하지 못함. 조합을 정한 뒤 18장의 절차로 실행
미확인 · 오탐 근거 · 예외나 유예: (없음)
재검사 소유자와 조건: 담당자 이름. 버튼의 마크업이나 처리기가 바뀌면 다시 검사`,
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Write the evidence comparing before and after the fix under the same conditions, then press “Tidy the evidence”. Nothing you type is sent or stored anywhere.',
    fields: {
      task: 'Common task',
      context: 'Build, environment, target, time',
      ruleBefore: 'Rule outcome — before the fix',
      ruleAfter: 'Rule outcome — after the fix',
      actionBefore: 'Behavior observed — before the fix',
      actionAfter: 'Behavior observed — after the fix',
      manual: 'Manual and assistive technology check',
      manualResult: 'Manual and assistive technology result',
      manualReason: 'Reason for not running and next attempt',
      open: 'Unconfirmed items, false-positive evidence, exception or waiver',
      owner: 'Retest owner and condition',
    },
    hints: {
      context:
        'Write what was made the same before and after. If something differed, write that too.',
      ruleBefore:
        'Write which rule it was in the build and environment field, not in the behavior field below.',
      actionBefore: 'Write the key pressed and the value read afterwards. Do not write a cause.',
      manualReason: 'Not run is neither a pass nor a failure.',
      open: 'Leave it empty if there is none. For a waiver write the target, impact, alternative, and expiry.',
    },
    groups: {
      common: 'Common conditions',
      rule: 'Rule',
      action: 'Behavior',
      manual: 'Manual and assistive technology',
      open: 'What remains',
    },
    outcomes: {
      passed: 'Passed',
      failed: 'Failed',
      inapplicable: 'Inapplicable',
      cantTell: 'Cannot tell',
      untested: 'Untested',
    },
    manuals: { done: 'Run', notRun: 'Not run' },
    choose: 'Choose',
    unchosen: '(not chosen)',
    empty: '(none)',
    submit: 'Tidy the evidence',
    reset: 'Reset',
    confirm: 'Erase the evidence you typed and the tidied text?',
    cancel: 'Cancel',
    erase: 'Erase all',
    errorTitle: (n) => (n === 1 ? '1 field to fill in' : `${n} fields to fill in`),
    needText: 'Please write something.',
    needChoice: 'Please choose one.',
    done: 'The evidence is tidied. Select the text below yourself to copy it. Nothing is stored on this site.',
    erased: 'Everything you typed and the tidied text are erased.',
    summaryHead: '[Evidence bundle before and after the fix]',
    summaryTitle: 'Tidied evidence (plain text)',
    staleTitle: 'Previously tidied evidence (before your edits)',
    stale:
      'The text below is from before your edits. Press “Tidy the evidence” again to reflect what is typed now.',
    copyHint: 'Select the text yourself to copy it.',
    reveal: 'Show solution',
    solutionNote:
      'Below is an example solution for the fix from B to C. It is for teaching and is not a result obtained by really running anything. It is not mixed with what you type.',
    solution: `[Evidence bundle before and after the fix] (example solution)
Common task: Turn on muting of S17 notifications by keyboard
Build, environment, target, time: Before is B, after is C. Same minimal document, same browser and version, same day. The target is the “Mute S17 notifications” button. The rule is button-name only
Rule outcome — before the fix: Passed
Rule outcome — after the fix: Passed
Behavior observed — before the fix: Reached by Tab. aria-pressed still false after Enter
Behavior observed — after the fix: Reached by Tab. After Enter aria-pressed is true, the state text says muted, focus stays on the button
Manual and assistive technology check: Not run
Reason for not running and next attempt: The screen reader combination is not decided yet. Run with the chapter 18 procedure once it is
Unconfirmed items, false-positive evidence, exception or waiver: (none)
Retest owner and condition: Owner’s name. Retest when the button’s markup or handler changes`,
  },
};
