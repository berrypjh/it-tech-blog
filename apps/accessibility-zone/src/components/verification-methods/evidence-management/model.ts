/** 19.6 근거 묶음 양식의 상태와 판정 없는 규칙. 화면과 나눠 둔다. 값은 어디에도 보내거나 저장하지 않는다. */

export type Outcome = '' | 'passed' | 'failed' | 'inapplicable' | 'cantTell' | 'untested';
export type Manual = '' | 'done' | 'notRun';

export type Bundle = {
  task: string;
  context: string;
  ruleBefore: Outcome;
  ruleAfter: Outcome;
  actionBefore: string;
  actionAfter: string;
  manual: Manual;
  manualResult: string;
  /** 미실행일 때만 쓰는 사유와 다음 시도. 결과 칸과 값을 따로 둔다. */
  manualReason: string;
  open: string;
  owner: string;
};

export type Field = keyof Bundle;

/** 규칙 결과와 수동 점검 여부는 비어 있는 채로 시작한다. 통과나 실행함을 기본값으로 두지 않는다. */
export const emptyBundle: Bundle = {
  task: '',
  context: '',
  ruleBefore: '',
  ruleAfter: '',
  actionBefore: '',
  actionAfter: '',
  manual: '',
  manualResult: '',
  manualReason: '',
  open: '',
  owner: '',
};

const ORDER: Field[] = [
  'task',
  'context',
  'ruleBefore',
  'ruleAfter',
  'actionBefore',
  'actionAfter',
  'manual',
  'manualResult',
  'manualReason',
  'open',
  'owner',
];

/** 화면과 요약에 나오는 칸. 수동 점검의 결과 칸과 미실행 사유 칸은 고른 쪽만 남긴다. */
export const shownFields = (bundle: Bundle): Field[] =>
  ORDER.filter(
    (field) =>
      (field !== 'manualResult' || bundle.manual === 'done') &&
      (field !== 'manualReason' || bundle.manual === 'notRun'),
  );

/** 채워야 하는데 비어 있는 칸. 미확인 · 오탐 칸은 없을 수 있어 비워 둘 수 있다. 내용이 맞는지는 판정하지 않는다. */
export const missingFields = (bundle: Bundle): Field[] =>
  shownFields(bundle).filter((field) => field !== 'open' && !bundle[field].trim());
