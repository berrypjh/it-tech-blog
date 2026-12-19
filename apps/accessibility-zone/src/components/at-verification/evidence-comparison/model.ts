/** 18.6 기록 양식의 상태와 판정 없는 규칙. 화면과 나눠 둔다. 값은 어디에도 보내거나 저장하지 않는다. */

export type Source = '' | 'direct' | 'report' | 'teaching' | 'notRun';
export type Outcome = '' | 'done' | 'assisted' | 'failed' | 'held';
export type Difference = '' | 'wording' | 'information' | 'operation' | 'none' | 'unknown';

export type Condition = {
  source: Source;
  environment: string;
  steps: string;
  observed: string;
  outcome: Outcome;
  help: string;
  impact: string;
  next: string;
  /** 미실행일 때만 쓰는 사유와 다음 시도. 가설 칸과 값을 따로 둔다. */
  reason: string;
};

export type Side = 'a' | 'b';
export type ConditionField = keyof Condition;
export type CommonField = 'task' | 'start' | 'expected' | 'difference';
export type FieldKey = CommonField | `${Side}.${ConditionField}`;

export type Report = {
  task: string;
  start: string;
  expected: string;
  difference: Difference;
  a: Condition;
  b: Condition;
};

const emptyCondition: Condition = {
  source: '',
  environment: '',
  steps: '',
  observed: '',
  outcome: '',
  help: '',
  impact: '',
  next: '',
  reason: '',
};

/** 출처는 비어 있는 채로 시작한다. 직접 관찰을 기본값으로 두지 않는다. */
export const emptyReport: Report = {
  task: '',
  start: '',
  expected: '',
  difference: '',
  a: emptyCondition,
  b: emptyCondition,
};

const ALL: ConditionField[] = [
  'source',
  'environment',
  'steps',
  'observed',
  'outcome',
  'help',
  'impact',
  'next',
];

/** 출처에 따라 화면과 요약에 나오는 칸. 미실행은 사유와 다음 시도만 남긴다. */
export const shownFields = (source: Source): ConditionField[] =>
  source === 'notRun' ? ['source', 'reason'] : ALL;

const REQUIRED: Record<Source, ConditionField[]> = {
  '': ['source'],
  direct: ['environment', 'steps', 'observed', 'outcome'],
  report: ['observed'],
  teaching: ['observed'],
  notRun: ['reason'],
};

/** 두 조건이 모두 실행된 기록일 때만 차이를 고른다. */
export const comparable = (report: Report) =>
  [report.a.source, report.b.source].every((source) => source !== '' && source !== 'notRun');

/** 채워야 하는데 비어 있는 칸. 내용이 맞는지는 판정하지 않는다. */
export const missingFields = (report: Report): FieldKey[] => {
  const common = (['task', 'start', 'expected'] as const).filter((key) => !report[key].trim());
  const sides = (['a', 'b'] as const).flatMap((side) =>
    REQUIRED[report[side].source]
      .filter((field) => !report[side][field].trim())
      .map((field): FieldKey => `${side}.${field}`),
  );
  const difference: FieldKey[] = comparable(report) && !report.difference ? ['difference'] : [];
  return [...common, ...sides, ...difference];
};
