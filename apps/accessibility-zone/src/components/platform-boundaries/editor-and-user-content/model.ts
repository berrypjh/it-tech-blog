/** 이미지의 쓰임. 정보를 전달하면 대체 텍스트가 필요하고, 장식이면 빈 alt를 의도해서 둔다. */
export type ImageUse = 'informative' | 'decorative';

/** 17.3 편집기가 다루는 공지 하나. items는 한 줄에 준비물 하나를 적은 글자다. */
export type Notice = { title: string; items: string; use: ImageUse; alt: string };

export type ErrorKey = 'title' | 'items' | 'alt';

/** 준비물 글자를 목록 항목으로 나눈다. 빈 줄은 버린다. */
export const listOf = (items: string) =>
  items
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** 발행된 이미지가 가질 alt 값. 장식이면 빈 문자열이다. */
export const altOf = (notice: Notice) => (notice.use === 'informative' ? notice.alt.trim() : '');

/**
 * 빠진 것을 칸 순서대로 돌려준다. 대체 텍스트는 있는지만 보고 글자 수로 품질을 판정하지 않는다.
 */
export const validate = (notice: Notice): ErrorKey[] => {
  const errors: ErrorKey[] = [];
  if (!notice.title.trim()) errors.push('title');
  if (listOf(notice.items).length === 0) errors.push('items');
  if (notice.use === 'informative' && !notice.alt.trim()) errors.push('alt');
  return errors;
};

export const sameNotice = (a: Notice, b: Notice) =>
  a.title === b.title && a.items === b.items && a.use === b.use && a.alt === b.alt;
