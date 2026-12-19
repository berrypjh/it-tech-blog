/** 주소의 result 값으로 고르는 장면. 목록에 없는 값은 기본으로 다룬다. */
export const SCENARIOS = ['default', 'slow', 'empty', 'error'] as const;
export type Scenario = (typeof SCENARIOS)[number];

export type SessionResult =
  | { kind: 'ok'; sessions: { id: string; seats: number }[] }
  | { kind: 'empty' }
  | { kind: 'error' };

/** 지연 장면에서만 쓰는 고정 대기 시간. 사용자 입력으로 바꿀 수 없다. */
const SLOW_MS = 1500;

/** 가상의 회차. 외부 서버나 저장소를 쓰지 않는다. */
const sessions = [
  { id: 'S17', seats: 15 },
  { id: 'S18', seats: 8 },
  { id: 'S19', seats: 20 },
];

export const toScenario = (value: string | string[] | undefined): Scenario =>
  SCENARIOS.find((item) => item === value) ?? 'default';

/** 교육용 조회. 지연은 지연 장면에서만 있고, 실패는 예외가 아니라 값으로 돌려준다. */
export const loadSessions = async (scenario: Scenario): Promise<SessionResult> => {
  if (scenario === 'slow') await new Promise((resolve) => setTimeout(resolve, SLOW_MS));
  if (scenario === 'empty') return { kind: 'empty' };
  if (scenario === 'error') return { kind: 'error' };
  return { kind: 'ok', sessions };
};
