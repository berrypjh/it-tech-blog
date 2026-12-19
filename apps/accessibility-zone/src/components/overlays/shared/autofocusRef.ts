/**
 * 요소에 실제 autofocus 속성을 쓴다. React의 autoFocus는 클라이언트에서 속성을 남기지 않아,
 * showModal()이 열 때마다 읽는 처음 초점 자리로 쓸 수 없다.
 */
export const autofocusRef = (element: HTMLElement | null) => {
  element?.setAttribute('autofocus', '');
};
