/** 15장 예제의 가상 행사 순서. 교육 예시이며 실제 행사가 아니다. */
export const SESSIONS = ['A', 'B', 'C'] as const;

export type SessionId = (typeof SESSIONS)[number];

/** from 자리의 항목을 to 자리로 옮긴 새 순서. 범위를 벗어나거나 같은 자리면 받은 순서를 그대로 돌려준다. */
export const moveItem = <T>(order: readonly T[], from: number, to: number): readonly T[] => {
  if (from === to || from < 0 || to < 0 || from >= order.length || to >= order.length) return order;
  const next = [...order];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};
