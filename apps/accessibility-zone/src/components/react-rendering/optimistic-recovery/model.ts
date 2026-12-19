import { isSeatCount } from '../shared/sessions';

/** 모의 서버에 보낸 요청 하나. generation은 보낸 순서(요청 세대)다. */
export type Pending = { label: string; generation: number; value: number };

/** 입력 옆에 남는 오류. 값이 잘못됐거나, 화면이 기다리던 요청이 실패했다. */
export type Fault = { kind: 'invalid' } | { kind: 'failed'; value: number };

/** 한 번 알리는 안내. */
export type Notice =
  | { kind: 'confirmed'; value: number }
  | { kind: 'duplicate'; value: number }
  | { kind: 'unchanged'; value: number }
  | { kind: 'canceled' };

/** 마지막으로 처리한 모의 응답. applied가 false면 무효가 된 요청이라 화면에 반영하지 않았다. */
export type Outcome = { label: string; ok: boolean; applied: boolean };

export type SaveState = {
  /** 지금까지 보낸 요청 수이자 가장 최근 요청의 세대. */
  generation: number;
  /** 서버가 확정했다고 화면이 아는 값. */
  confirmed: number;
  /** 화면이 결과를 기다리는 요청의 세대. 없으면 null. */
  owner: number | null;
  /** 아직 응답하지 않은 모의 요청. 무효가 된 것도 늦게 응답할 수 있게 남긴다. */
  pending: Pending[];
  draft: string;
  fault: Fault | null;
  notice: Notice | null;
  last: Outcome | null;
};

export type SaveAction =
  | { type: 'edit'; draft: string }
  | { type: 'submit' }
  | { type: 'retry' }
  | { type: 'respond'; label: string; ok: boolean }
  | { type: 'cancel' }
  | { type: 'reset' };

/** 14.8의 마지막 확정값에서 출발한다. 페이지 사이에 값을 넘겨받지는 않는다. */
const START = 15;

export const initialState: SaveState = {
  generation: 0,
  confirmed: START,
  owner: null,
  pending: [],
  draft: String(START),
  fault: null,
  notice: null,
  last: null,
};

/** 화면이 기다리는 요청. 같은 회차에서 가장 최근에 보낸 유효한 요청 하나다. */
export const ownerOf = (state: SaveState) =>
  state.pending.find((request) => request.generation === state.owner) ?? null;

/** 표시 중인 값. 기다리는 요청이 있으면 그 예상값, 없으면 확정값. */
export const displayedOf = (state: SaveState) => ownerOf(state)?.value ?? state.confirmed;

const labelOf = (index: number) => (index < 26 ? String.fromCharCode(65 + index) : `R${index + 1}`);

const send = (state: SaveState, value: number): SaveState => {
  const generation = state.generation + 1;
  return {
    ...state,
    generation,
    owner: generation,
    pending: [...state.pending, { label: labelOf(state.generation), generation, value }],
    fault: null,
    notice: null,
  };
};

const submit = (state: SaveState): SaveState => {
  const text = state.draft.trim();
  if (!isSeatCount(text)) return { ...state, fault: { kind: 'invalid' }, notice: null };

  const value = Number(text);
  const owner = ownerOf(state);
  if (owner?.value === value) return { ...state, notice: { kind: 'duplicate', value } };
  if (!owner && value === state.confirmed)
    return { ...state, fault: null, notice: { kind: 'unchanged', value } };
  return send(state, value);
};

const respond = (state: SaveState, label: string, ok: boolean): SaveState => {
  const request = state.pending.find((item) => item.label === label);
  if (!request) return state;

  const pending = state.pending.filter((item) => item !== request);
  const applied = request.generation === state.owner;
  const last = { label, ok, applied };
  if (!applied) return { ...state, pending, last };
  if (ok)
    return {
      ...state,
      pending,
      last,
      owner: null,
      confirmed: request.value,
      fault: null,
      notice: { kind: 'confirmed', value: request.value },
    };
  return {
    ...state,
    pending,
    last,
    owner: null,
    fault: { kind: 'failed', value: request.value },
    notice: null,
  };
};

/** 동일 회차의 가장 최근 유효한 요청만 화면을 바꾼다. 무효가 된 요청의 응답은 기록만 남긴다. */
export const saveReducer = (state: SaveState, action: SaveAction): SaveState => {
  switch (action.type) {
    case 'edit':
      return { ...state, draft: action.draft };
    case 'submit':
      return submit(state);
    case 'retry':
      return state.fault?.kind === 'failed' ? send(state, state.fault.value) : state;
    case 'respond':
      return respond(state, action.label, action.ok);
    case 'cancel':
      return state.owner === null ? state : { ...state, owner: null, notice: { kind: 'canceled' } };
    case 'reset':
      return { ...initialState, generation: state.generation, pending: state.pending };
  }
};
