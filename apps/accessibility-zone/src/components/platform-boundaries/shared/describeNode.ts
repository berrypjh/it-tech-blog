/**
 * 요소를 태그와 구별에 쓸 글자로 짧게 적는다. 이름 계산이 아니라 DOM에서 읽은 글자다.
 * 입력은 연결된 label, 프레임은 title 속성, 그 밖은 자기 글자를 쓴다.
 */
export const describeNode = (node: Element | null | undefined) => {
  if (!node) return 'null';
  const tag = node.tagName.toLowerCase();
  if (tag === 'body') return '<body>';
  const text =
    node instanceof HTMLInputElement
      ? node.labels?.[0]?.textContent
      : (node.getAttribute('title') ?? node.textContent);
  const type = node.getAttribute('type');
  return `<${tag}${type ? ` type="${type}"` : ''}> ${(text ?? '').trim().slice(0, 40)}`.trim();
};
