import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

import { KWCAG_REGISTRY } from '@/components/shared/kwcag';
import { wcag22 } from '@/components/shared/wcag';

/** 21장 근거를 공식 원문에서 확인한 날. */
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

/** 21장이 인용하는 공식 문서. 규범(WCAG · ARIA)과 방법론 · 안내 문서를 note에 구분해 적는다. */
export const SOURCES = {
  wcagEm: ref(
    'https://www.w3.org/TR/wcag-em-2/',
    'W3C',
    'WCAG Evaluation Methodology (WCAG-EM) 2.0',
    '평가 방법론. W3C Group Note, 2026-07-23. 규범이 아니며 WCAG 2에 요구사항을 더하지 않음',
    'Evaluation methodology; W3C Group Note, 23 July 2026. Not normative and adds no requirements to WCAG 2',
  ),
  wcag22: ref(
    'https://www.w3.org/TR/2024/REC-WCAG22-20241212/',
    'W3C',
    'Web Content Accessibility Guidelines (WCAG) 2.2',
    '규범. W3C 권고, 2024-12-12판. 적합성 요구사항 5.2.2 전체 페이지 · 5.2.3 완전한 과정',
    'Normative; W3C Recommendation, 12 December 2024. Conformance requirements 5.2.2 Full pages and 5.2.3 Complete processes',
  ),
  involvingUsers: ref(
    'https://www.w3.org/WAI/test-evaluate/involving-users/',
    'W3C WAI',
    'Involving Users in Evaluating Web Accessibility',
    '안내 문서. 2024-04-30 갱신',
    'Guidance; updated 30 April 2024',
  ),
  aria12: ref(
    'https://www.w3.org/TR/wai-aria-1.2/',
    'W3C',
    'Accessible Rich Internet Applications (WAI-ARIA) 1.2',
    '규범. W3C 권고, 2023-06-06',
    'Normative; W3C Recommendation, 6 June 2023',
  ),
  htmlAria: ref(
    'https://www.w3.org/TR/html-aria/',
    'W3C',
    'ARIA in HTML',
    '규범. W3C 권고, 2026-08-11판',
    'Normative; W3C Recommendation, 11 August 2026',
  ),
  apgReadMe: ref(
    'https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/',
    'W3C WAI',
    'ARIA Authoring Practices Guide — Read Me First',
    '권장 패턴의 안내. 브라우저와 보조기술 조합마다 시험하라고 권함',
    'Guidance on recommended patterns; advises testing each browser and assistive technology combination',
  ),
  nameRoleValue: ref(
    wcag22('name-role-value'),
    'W3C',
    'WCAG 2.2 — 4.1.2 Name, Role, Value',
    '규범. Level A. W3C 권고 2024-12-12판',
    'Normative; Level A. W3C Recommendation, 12 December 2024',
  ),
  labelInName: ref(
    wcag22('label-in-name'),
    'W3C',
    'WCAG 2.2 — 2.5.3 Label in Name',
    '규범. Level A. W3C 권고 2024-12-12판',
    'Normative; Level A. W3C Recommendation, 12 December 2024',
  ),
  contrastMinimum: ref(
    wcag22('contrast-minimum'),
    'W3C',
    'WCAG 2.2 — 1.4.3 Contrast (Minimum)',
    '규범. Level AA. W3C 권고 2024-12-12판',
    'Normative; Level AA. W3C Recommendation, 12 December 2024',
  ),
  mozillaBugs: ref(
    'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
    'Mozilla',
    'Bug Writing Guidelines',
    '제보 작성 안내. 표준이 아님. 쪽에 갱신일 표시 없음',
    'Guidance for writing reports; not a standard. The page shows no update date',
  ),
  webkitBugs: ref(
    'https://webkit.org/bug-report-guidelines/',
    'WebKit',
    'Bug Report Guidelines',
    '제보 작성 안내. 표준이 아님. 쪽에 갱신일 표시 없음',
    'Guidance for writing reports; not a standard. The page shows no update date',
  ),
};

/**
 * KWCAG 2.2 등록 페이지. 이 장을 쓸 때는 페이지의 한글이 깨져 번호(KS X OT0003)와 날짜(2022-12-28)만 읽었다.
 * 5.4.3의 문장은 04.5가 2026-11-06에 첨부 원문에서 확인해 인용한 것을 따른다.
 */
export const KWCAG_SOURCE: DocReference = {
  href: KWCAG_REGISTRY,
  source: { ko: '국립전파연구원', en: 'National Radio Research Agency' },
  title: {
    ko: '한국형 웹 콘텐츠 접근성 지침 2.2 (KS X OT0003:2022)',
    en: 'Korean Web Content Accessibility Guidelines 2.2 (KS X OT0003:2022)',
  },
  note: {
    ko: '등록 페이지와 첨부 원문. 5.4.3 문장은 04.5의 인용(2026-11-06 확인)을 따름. 2026-12-20에는 번호와 날짜만 다시 읽음',
    en: 'Registry page with the attached original. The 5.4.3 wording follows the quotation in 04.5 (checked 2026-11-06). On 2026-12-20 only the number and date were read again',
  },
};
