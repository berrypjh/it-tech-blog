/**
 * 13장 예제의 모달 대화상자. 좁은 화면과 확대에서도 화면 안에 들어오고 넘치면 안에서 스크롤한다.
 * 배경 가림막은 빛을 줄이는 표현이라 토큰이 없어 셸의 가림막과 같은 값을 쓴다.
 */
export const modalClass =
  'm-auto max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100vw-2rem))] overflow-y-auto rounded-md border border-stroke-default bg-background-surface p-lg text-xsm text-text-default backdrop:bg-black/60';

/** show()로 여는 모달 아닌 대화상자. 본문을 가리지 않게 제자리에 둔다. */
export const inlineDialogClass =
  'static w-full rounded-md border border-stroke-default bg-background-surface p-lg text-xsm text-text-default';

export const dialogTitleClass = 'text-sm font-bold text-text-default';
export const dialogActionsClass = 'mt-md flex flex-wrap gap-sm';

/** popover="auto"로 띄우는 도움말. 화면 가운데에 두어 좁은 화면과 확대에서도 잘리지 않는다. */
export const popoverClass =
  'm-auto max-h-[calc(100dvh-2rem)] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-md border border-stroke-default bg-background-surface p-lg text-xsm text-text-default';
