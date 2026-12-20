/**
 * 가상 과제 BK-23의 상태 모형. 화면을 모르는 순수 함수만 둔다.
 * 실제 기관 · 사람 · 일정 · 서버가 아니고, 요청과 응답은 사람이 버튼으로 한 단계씩 전달한다.
 */
export type SessionId = 'R17' | 'R18';
export type Filter = 'all' | 'am' | 'pm' | 'eve';
export type Method = '' | 'onsite' | 'online';
export type Step = 'search' | 'auth' | 'method' | 'review' | 'done';

export const SESSIONS: { id: SessionId; time: 'am' | 'pm' }[] = [
  { id: 'R17', time: 'am' },
  { id: 'R18', time: 'pm' },
];
export const FILTERS: Filter[] = ['all', 'am', 'pm', 'eve'];
export const METHODS: Exclude<Method, ''>[] = ['onsite', 'online'];

/** 공개된 교육용 확인 코드. 비밀이 아니고 화면에 그대로 적는다. */
export const TEACHING_CODE = 'P03-2323';

export const sessionsFor = (filter: Filter): SessionId[] =>
  SESSIONS.filter((s) => filter === 'all' || s.time === filter).map((s) => s.id);

/** 회차 찾기 화면이 보여 주는 것. latestId는 마지막으로 보낸 요청의 번호다. */
export type SearchView = {
  filter: Filter;
  latestId: number;
  list: SessionId[];
  status: 'ready' | 'waiting' | 'error';
};
export type SearchResponse = { id: number; filter: Filter; ok: boolean; list: SessionId[] };
export type SearchRequest = {
  id: number;
  filter: Filter;
  state: 'pending' | 'applied' | 'failed' | 'ignored';
};

export type Notice =
  | { key: 'waiting' | 'found' | 'empty' | 'searchError'; filter: Filter; count: number }
  | {
      key:
        | 'pickFirst'
        | 'expired'
        | 'signedIn'
        | 'sending'
        | 'duplicate'
        | 'rejected'
        | 'confirmed'
        | 'cancelled';
    };

export type Booking = {
  step: Step;
  /** 재인증 뒤 돌아갈 단계. */
  returnTo: Step | null;
  view: SearchView;
  requests: SearchRequest[];
  selected: SessionId | null;
  signedIn: boolean;
  method: Method;
  methodError: boolean;
  submitting: boolean;
  submitCount: number;
  rejected: boolean;
  confirmed: SessionId[];
  notice: Notice | null;
};

export const initialBooking: Booking = {
  step: 'search',
  returnTo: null,
  view: { filter: 'all', latestId: 0, list: sessionsFor('all'), status: 'ready' },
  requests: [],
  selected: null,
  signedIn: false,
  method: '',
  methodError: false,
  submitting: false,
  submitCount: 0,
  rejected: false,
  confirmed: [],
  notice: null,
};

export type Action =
  | { type: 'filter'; filter: Filter }
  | { type: 'responded'; response: SearchResponse; view: SearchView }
  | { type: 'select'; id: SessionId }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'signIn' }
  | { type: 'expire' }
  | { type: 'method'; method: Method }
  | { type: 'toReview' }
  | { type: 'submit' }
  | { type: 'submitResponse' }
  | { type: 'cancelBooking' }
  | { type: 'reset' };

/** 요청 번호를 A, B, C…로 적는다. */
export const letter = (id: number) => String.fromCharCode(64 + id);

const previous: Record<Step, Step> = {
  search: 'search',
  auth: 'search',
  method: 'search',
  review: 'method',
  done: 'done',
};

const searchNotice = (view: SearchView): Notice =>
  view.status === 'error'
    ? { key: 'searchError', filter: view.filter, count: 0 }
    : {
        key: view.list.length ? 'found' : 'empty',
        filter: view.filter,
        count: view.list.length,
      };

/**
 * 한 과정의 상태 전이. 응답을 화면에 반영할지는 화면 쪽 applyResponse가 정해 view로 넘긴다.
 * 여기서는 넘어온 view가 이전과 같은 객체면 그 응답을 "반영 안 함"으로 적는다.
 */
export const reduce = (state: Booking, action: Action): Booking => {
  switch (action.type) {
    case 'filter': {
      const id = state.requests.length + 1;
      return {
        ...state,
        view: { ...state.view, filter: action.filter, latestId: id, status: 'waiting' },
        requests: [...state.requests, { id, filter: action.filter, state: 'pending' }],
        notice: { key: 'waiting', filter: action.filter, count: 0 },
      };
    }
    case 'responded': {
      const { response, view } = action;
      const changed = view !== state.view;
      const outcome = !changed ? 'ignored' : response.ok ? 'applied' : 'failed';
      return {
        ...state,
        view,
        requests: state.requests.map((r) => (r.id === response.id ? { ...r, state: outcome } : r)),
        // 회차 찾기를 떠난 뒤 도착한 응답은 알리지 않는다.
        notice: changed && state.step === 'search' ? searchNotice(view) : state.notice,
      };
    }
    case 'select':
      return { ...state, selected: action.id, notice: null };
    case 'next':
      if (!state.selected) return { ...state, notice: { key: 'pickFirst' } };
      return { ...state, step: state.signedIn ? 'method' : 'auth', notice: null };
    case 'back':
      return {
        ...state,
        step: previous[state.step],
        returnTo: null,
        methodError: false,
        notice: null,
      };
    case 'signIn':
      return {
        ...state,
        signedIn: true,
        step: state.returnTo ?? 'method',
        returnTo: null,
        notice: { key: 'signedIn' },
      };
    case 'expire':
      return {
        ...state,
        signedIn: false,
        returnTo: state.step,
        step: 'auth',
        notice: { key: 'expired' },
      };
    case 'method':
      return { ...state, method: action.method, methodError: false };
    case 'toReview':
      return state.method
        ? { ...state, step: 'review', methodError: false, notice: null }
        : { ...state, methodError: true, notice: null };
    case 'submit':
      // 기다리는 제출이 있으면 새 요청을 만들지 않는다.
      if (state.submitting) return { ...state, notice: { key: 'duplicate' } };
      return {
        ...state,
        submitting: true,
        submitCount: state.submitCount + 1,
        notice: { key: 'sending' },
      };
    case 'submitResponse':
      if (!state.submitting || !state.selected) return state;
      // 가상 서버는 첫 제출을 거절하고 그다음 제출을 받는다.
      if (!state.rejected) {
        return {
          ...state,
          submitting: false,
          rejected: true,
          step: 'method',
          notice: { key: 'rejected' },
        };
      }
      return {
        ...state,
        submitting: false,
        step: 'done',
        confirmed: [state.selected],
        notice: { key: 'confirmed' },
      };
    case 'cancelBooking':
      return state.confirmed.length
        ? { ...state, confirmed: [], notice: { key: 'cancelled' } }
        : state;
    case 'reset':
      return initialBooking;
  }
};
