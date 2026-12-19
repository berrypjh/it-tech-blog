import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

import { wcag22 } from '@/components/shared/wcag';

/** 17장 근거를 공식 원문에서 확인한 날. */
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

const HTML_KO = 'HTML Living Standard. 2026-12-18 갱신본';
const HTML_EN = 'HTML Living Standard; last updated 2026-12-18';

/** 17장이 인용하는 공식 문서. 페이지마다 필요한 것만 골라 쓴다. 문서의 지위(표준 · 권고 · 초안 · 기법 · 해설)를 note에 적는다. */
export const SOURCES = {
  shadowTrees: ref(
    'https://dom.spec.whatwg.org/#shadow-trees',
    'WHATWG',
    'DOM Standard — Shadow tree',
    'DOM Living Standard. 2026-12-19 갱신본',
    'DOM Living Standard; last updated 2026-12-19',
  ),
  activeElement: ref(
    'https://html.spec.whatwg.org/multipage/interaction.html#dom-documentorshadowroot-activeelement',
    'WHATWG',
    'HTML Standard — DocumentOrShadowRoot.activeElement',
    HTML_KO,
    HTML_EN,
  ),
  customElements: ref(
    'https://html.spec.whatwg.org/multipage/custom-elements.html',
    'WHATWG',
    'HTML Standard — Custom elements',
    HTML_KO,
    HTML_EN,
  ),
  reflected: ref(
    'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Reflected_attributes',
    'MDN',
    'Reflected attributes',
    '규범이 아닌 해설 문서. 2026-03-15 수정본',
    'An explanatory page, not normative; last modified 2026-03-15',
  ),
  iframe: ref(
    'https://html.spec.whatwg.org/multipage/iframe-embed-object.html#the-iframe-element',
    'WHATWG',
    'HTML Standard — The iframe element',
    HTML_KO,
    HTML_EN,
  ),
  h64: ref(
    'https://www.w3.org/WAI/WCAG22/Techniques/html/H64',
    'W3C',
    'Technique H64: Using the title attribute of the iframe element',
    '기법 문서. 충족 방법의 예시이고 요구 사항이 아님. 2026-01-12 갱신본',
    'A technique; an example of a way to meet WCAG, not a requirement; updated 2026-01-12',
  ),
  conformance: ref(
    wcag22('conformance-reqs'),
    'W3C',
    'WCAG 2.2 — Conformance requirements',
    '규범 근거. W3C 권고 2024-12-12',
    'The normative basis; W3C Recommendation 2024-12-12',
  ),
  partial: ref(
    wcag22('conformance-partial'),
    'W3C',
    'WCAG 2.2 — Statement of partial conformance: third-party content',
    '규범 근거. W3C 권고 2024-12-12',
    'The normative basis; W3C Recommendation 2024-12-12',
  ),
  atag: ref(
    'https://www.w3.org/TR/ATAG20/',
    'W3C',
    'Authoring Tool Accessibility Guidelines (ATAG) 2.0',
    'W3C 권고 2015-09-24. 본문은 WCAG 2.0을 가리킴',
    'W3C Recommendation 2015-09-24; its text refers to WCAG 2.0',
  ),
  cssDisplay: ref(
    'https://www.w3.org/TR/css-display-3/#box-generation',
    'W3C',
    'CSS Display Module Level 3 — Box generation',
    '후보 권고 초안 2026-06-05. 바뀔 수 있는 문서',
    'Candidate Recommendation Draft 2026-06-05; may change',
  ),
  f87: ref(
    'https://www.w3.org/WAI/WCAG22/Techniques/failures/F87',
    'W3C',
    '[Obsolete] F87: Failure of Success Criterion 1.3.1 due to inserting non-decorative content by using ::before and ::after',
    '폐기된 실패 기법. 2026-11-16 갱신본',
    'An obsolete failure technique; updated 2026-11-16',
  ),
  mdnDisplay: ref(
    'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display',
    'MDN',
    'display — Accessibility',
    '규범이 아닌 해설 문서. 구현 편차를 적은 부분을 읽음',
    'An explanatory page, not normative; read for its notes on implementation differences',
  ),
  accname11: ref(
    'https://www.w3.org/TR/accname-1.1/',
    'W3C',
    'Accessible Name and Description Computation 1.1',
    'W3C 권고 2018-12-18',
    'W3C Recommendation 2018-12-18',
  ),
  accname12: ref(
    'https://www.w3.org/TR/accname-1.2/',
    'W3C',
    'Accessible Name and Description Computation 1.2',
    '작업 초안 2026-12-16. 권고가 아니며 바뀔 수 있음',
    'Working Draft 2026-12-16; not a Recommendation and may change',
  ),
};
