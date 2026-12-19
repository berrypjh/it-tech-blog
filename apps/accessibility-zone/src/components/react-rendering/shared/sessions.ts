/** 16장 예제가 함께 쓰는 가상의 회차. 실제 행사가 아니다. */
export const SESSION_IDS = ['S17', 'S18', 'S19'] as const;
export type SessionId = (typeof SESSION_IDS)[number];

/** 좌석 수로 받는 값: 1 이상의 정수. */
export const isSeatCount = (value: string) => /^[1-9]\d*$/.test(value.trim());

/** 예제의 입력 칸. 두 테마에서 테두리와 바탕을 토큰으로 그린다. */
export const fieldClass =
  'w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm text-text-default aria-[invalid=true]:border-stroke-error';

/** 쓸 수 없는 버튼은 색이 아니라 테두리 모양으로도 드러낸다. */
export const buttonClass =
  'min-h-[2.75rem] disabled:border-dashed disabled:text-text-light aria-disabled:border-dashed aria-disabled:text-text-light';
