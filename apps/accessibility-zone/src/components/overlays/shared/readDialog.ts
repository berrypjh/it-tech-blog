/** 대화상자의 실제 DOM 상태. :modal을 모르는 브라우저에서는 unsupported로 적는다. */
export const readDialog = (dialog: HTMLDialogElement | null) => {
  if (!dialog) return { open: 'false', modal: 'false' };
  let modal: string;
  try {
    modal = String(dialog.matches(':modal'));
  } catch {
    modal = 'unsupported';
  }
  return { open: String(dialog.open), modal };
};
