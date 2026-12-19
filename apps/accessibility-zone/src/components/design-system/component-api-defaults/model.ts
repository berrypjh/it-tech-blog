/** 20.3 가상 저장 과업의 상태와 전이. 화면과 나눠 둔다. 실제 통신은 없고 응답은 모의 버튼이 정한다. */

export type SessionId = 'S17' | 'S18';
export type Phase = 'idle' | 'pending' | 'error';

export type Row = {
  id: SessionId;
  /** 확정된 음소거 상태. 예시 정책: 저장이 성공할 때만 바뀐다. */
  muted: boolean;
  phase: Phase;
};

export type State = { rows: Row[]; requests: number };

export const initialState: State = {
  rows: [
    { id: 'S17', muted: false, phase: 'idle' },
    { id: 'S18', muted: false, phase: 'idle' },
  ],
  requests: 0,
};

const update = (state: State, id: SessionId, change: (row: Row) => Row): State => ({
  ...state,
  rows: state.rows.map((row) => (row.id === id ? change(row) : row)),
});

const phaseOf = (state: State, id: SessionId) => state.rows.find((row) => row.id === id)?.phase;

/** 저장 요청을 보낸다. 같은 항목에 대기 중인 요청이 있으면 아무것도 바꾸지 않는다. 오류 뒤의 재시도도 이 경로다. */
export const request = (state: State, id: SessionId): State =>
  phaseOf(state, id) === 'pending'
    ? state
    : {
        ...update(state, id, (row) => ({ ...row, phase: 'pending' })),
        requests: state.requests + 1,
      };

/** 대기 중인 요청에 응답한다. 성공이면 그 항목의 확정 상태만 뒤집고, 실패면 확정 상태는 그대로 둔다. */
export const respond = (state: State, id: SessionId, ok: boolean): State =>
  phaseOf(state, id) !== 'pending'
    ? state
    : update(state, id, (row) =>
        ok ? { ...row, muted: !row.muted, phase: 'idle' } : { ...row, phase: 'error' },
      );

/** 두 항목의 순서를 바꾼다. 상태는 id를 따라간다. */
export const swap = (state: State): State => ({ ...state, rows: [...state.rows].reverse() });
