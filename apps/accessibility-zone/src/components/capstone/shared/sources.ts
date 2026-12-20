import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

/** 23장 근거를 공식 원문에서 확인한 날. */
const CHECKED = { ko: '2026-12-20 확인', en: 'checked 2026-12-20' };

const ref = (
  href: string,
  source: string,
  title: string,
  ko: string,
  en: string,
): DocReference => ({
  href,
  source: same(source),
  title: same(title),
  note: { ko: `${ko} (${CHECKED.ko})`, en: `${en} (${CHECKED.en})` },
});

/** 23장이 인용하는 문서. 규범 · 라이브러리 문서 · 작성 안내를 note에 구분해 적는다. */
export const SOURCES = {
  reactUseId: ref(
    'https://react.dev/reference/react/useId',
    'React',
    'useId',
    '라이브러리 문서. 접근성 속성에 넘길 고유 ID를 만들고, 목록의 key에는 쓰지 않는다는 설명. 쪽에 날짜 표시 없음',
    'Library documentation; generates unique IDs for accessibility attributes and is not for list keys. No date shown on the page',
  ),
  reactState: ref(
    'https://react.dev/learn/preserving-and-resetting-state',
    'React',
    'Preserving and Resetting State',
    '라이브러리 문서. 컴포넌트를 제거하면 그 상태도 사라진다는 설명. 쪽에 날짜 표시 없음',
    'Library documentation; removing a component destroys its state. No date shown on the page',
  ),
  htmlDialog: ref(
    'https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element',
    'WHATWG',
    'HTML Standard: The dialog element',
    '규범. Living Standard, 2026-12-18 갱신 표시. 이 장은 세부 문장을 인용하지 않음',
    'Normative; Living Standard, shown as last updated 18 December 2026. This chapter quotes no detailed wording',
  ),
  apgDialog: ref(
    'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/',
    'W3C WAI',
    'ARIA Authoring Practices Guide: Dialog (Modal) Pattern',
    '작성 안내. 처음 초점 자리와 닫은 뒤 초점이 돌아갈 곳에 대한 권고. 쪽에 날짜 표시 없음',
    'Authoring guidance; advice on initial focus and where focus returns after closing. No date shown on the page',
  ),
  nextAccessibility: ref(
    'https://nextjs.org/docs/architecture/accessibility',
    'Next.js',
    'Accessibility',
    '프레임워크 문서. 경로 알림이 document.title, h1, 경로 순으로 이름을 찾는다는 설명. 2024-11-06 갱신 표시',
    'Framework documentation; the route announcer looks at document.title, then h1, then the pathname. Shown as last updated 6 November 2024',
  ),
};
