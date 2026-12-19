import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

import { understanding } from '@/components/shared/wcag';

/** 20장 근거를 공식 원문에서 확인한 날. */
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

const UNDERSTANDING_KO = '규범이 아닌 해설 문서';
const UNDERSTANDING_EN = 'Informative explanation, not normative';

/** 20장이 인용하는 공식 문서. 규범(WCAG · ARIA · ARIA in HTML), 해설(Understanding), 권장 패턴(APG)을 note에 구분해 적는다. */
export const SOURCES = {
  wcag22: ref(
    'https://www.w3.org/TR/2024/REC-WCAG22-20241212/',
    'W3C',
    'Web Content Accessibility Guidelines (WCAG) 2.2',
    '규범. W3C 권고, 2024-12-12판',
    'Normative; W3C Recommendation, 12 December 2024',
  ),
  aria12: ref(
    'https://www.w3.org/TR/wai-aria-1.2/',
    'W3C',
    'Accessible Rich Internet Applications (WAI-ARIA) 1.2',
    '규범. W3C 권고, 2023-06-06. aria-pressed · aria-disabled',
    'Normative; W3C Recommendation, 6 June 2023; aria-pressed and aria-disabled',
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
    '권장 패턴의 안내. 규범이 아님',
    'Guidance on recommended patterns; not normative',
  ),
  apgButton: ref(
    'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
    'W3C WAI',
    'ARIA Authoring Practices Guide — Button Pattern',
    '권장 패턴. 규범이 아님',
    'A recommended pattern; not normative',
  ),
  contrast: ref(
    understanding('contrast-minimum'),
    'W3C WAI',
    'Understanding SC 1.4.3: Contrast (Minimum)',
    `${UNDERSTANDING_KO}. 2026-11-16 갱신`,
    `${UNDERSTANDING_EN}; updated 16 November 2026`,
  ),
  nonTextContrast: ref(
    understanding('non-text-contrast'),
    'W3C WAI',
    'Understanding SC 1.4.11: Non-text Contrast',
    UNDERSTANDING_KO,
    UNDERSTANDING_EN,
  ),
  focusNotObscured: ref(
    understanding('focus-not-obscured-minimum'),
    'W3C WAI',
    'Understanding SC 2.4.11: Focus Not Obscured (Minimum)',
    `${UNDERSTANDING_KO}. 2026-06-15 갱신`,
    `${UNDERSTANDING_EN}; updated 15 June 2026`,
  ),
  focusAppearance: ref(
    understanding('focus-appearance'),
    'W3C WAI',
    'Understanding SC 2.4.13: Focus Appearance',
    UNDERSTANDING_KO,
    UNDERSTANDING_EN,
  ),
  targetSize: ref(
    understanding('target-size-minimum'),
    'W3C WAI',
    'Understanding SC 2.5.8: Target Size (Minimum)',
    `${UNDERSTANDING_KO}. 2026-11-16 갱신`,
    `${UNDERSTANDING_EN}; updated 16 November 2026`,
  ),
  labelInName: ref(
    understanding('label-in-name'),
    'W3C WAI',
    'Understanding SC 2.5.3: Label in Name',
    `${UNDERSTANDING_KO}. 2026-10-04 갱신`,
    `${UNDERSTANDING_EN}; updated 4 October 2026`,
  ),
  animation: ref(
    understanding('animation-from-interactions'),
    'W3C WAI',
    'Understanding SC 2.3.3: Animation from Interactions',
    `${UNDERSTANDING_KO}. 2025-09-16 갱신`,
    `${UNDERSTANDING_EN}; updated 16 September 2025`,
  ),
};
