import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

/** 19장 근거를 공식 원문에서 확인한 날. */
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

/** 19장이 인용하는 공식 문서. 페이지마다 필요한 것만 골라 쓴다. 판본이 있는 문서는 판본을 note에 적는다. */
export const SOURCES = {
  axePlaywright: ref(
    'https://github.com/abhinaba-ghosh/axe-playwright/blob/v2.2.2/src/index.ts',
    'axe-playwright',
    'src/index.ts',
    '이 저장소에 설치된 v2.2.2의 소스. injectAxe · getAxeResults의 정의',
    'Source of v2.2.2, the version installed in this repository; defines injectAxe and getAxeResults',
  ),
  axeApi: ref(
    'https://github.com/dequelabs/axe-core/blob/v4.11.3/doc/API.md',
    'Deque',
    'axe-core API documentation',
    'v4.11.3 문서. 결과 객체와 runOnly · 검사 범위',
    'Documentation for v4.11.3; the results object, runOnly, and context',
  ),
  playwrightA11y: ref(
    'https://playwright.dev/docs/accessibility-testing',
    'Playwright',
    'Accessibility testing',
    '판본 표기가 없는 최신 문서. @axe-core/playwright 예제이며 이 저장소의 패키지와 다름',
    'Latest documentation without a version label; uses @axe-core/playwright, not the package in this repository',
  ),
  locators: ref(
    'https://playwright.dev/docs/locators',
    'Playwright',
    'Locators',
    '판본 표기가 없는 최신 문서. 역할 locator와 Shadow DOM',
    'Latest documentation without a version label; role locators and Shadow DOM',
  ),
  assertions: ref(
    'https://playwright.dev/docs/test-assertions',
    'Playwright',
    'Assertions',
    '판본 표기가 없는 최신 문서. 이름 · 역할 · 초점 · 속성 단언',
    'Latest documentation without a version label; name, role, focus, and attribute assertions',
  ),
  ariaSnapshots: ref(
    'https://playwright.dev/docs/aria-snapshots',
    'Playwright',
    'Snapshot testing (aria snapshots)',
    '판본 표기가 없는 최신 문서',
    'Latest documentation without a version label',
  ),
  apgButton: ref(
    'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
    'W3C WAI',
    'ARIA Authoring Practices Guide — Button Pattern',
    '규범이 아닌 작성 안내. 토글 버튼의 aria-pressed와 이름, Enter · Space',
    'Authoring guidance, not normative; aria-pressed and the name of a toggle button, Enter and Space',
  ),
  actFormat: ref(
    'https://www.w3.org/TR/act-rules-format-1.1/',
    'W3C',
    'Accessibility Conformance Testing (ACT) Rules Format 1.1',
    'W3C 권고, 2026-02-05',
    'W3C Recommendation, 5 February 2026',
  ),
  actButtonName: ref(
    'https://www.w3.org/WAI/standards-guidelines/act/rules/97a4e1/',
    'W3C WAI',
    'ACT Rule 97a4e1 — Button has non-empty accessible name',
    'ACT 규칙. 2023-08-31 갱신본',
    'ACT Rule; updated 31 August 2023',
  ),
  selectingTools: ref(
    'https://www.w3.org/WAI/test-evaluate/tools/selecting/',
    'W3C WAI',
    'Selecting Web Accessibility Evaluation Tools',
    'WAI 안내 문서. 2024-05-13 갱신',
    'WAI resource; updated 13 May 2024',
  ),
  involvingUsers: ref(
    'https://www.w3.org/WAI/test-evaluate/involving-users/',
    'W3C WAI',
    'Involving Users in Evaluating Web Accessibility',
    'WAI 안내 문서. 2021-06-01 갱신, 링크는 2024-04-30 갱신',
    'WAI resource; updated 2021-06-01, links updated 2024-04-30',
  ),
  storybookA11y: ref(
    'https://storybook.js.org/docs/writing-tests/accessibility-testing',
    'Storybook',
    'Accessibility tests',
    '버전 11 문서. 이 저장소에 설치된 10.4와 판이 다름',
    'Version 11 documentation; differs from 10.4 installed in this repository',
  ),
  storybookInteraction: ref(
    'https://storybook.js.org/docs/writing-tests/interaction-testing',
    'Storybook',
    'Interaction tests',
    '버전 11 문서. 이 저장소에 설치된 10.4와 판이 다름',
    'Version 11 documentation; differs from 10.4 installed in this repository',
  ),
  wcag22: ref(
    'https://www.w3.org/TR/WCAG22/',
    'W3C',
    'Web Content Accessibility Guidelines (WCAG) 2.2',
    'W3C 권고, 2024-12-12판. 1.4.4 Resize Text',
    'W3C Recommendation, 12 December 2024; 1.4.4 Resize Text',
  ),
  reflow: ref(
    'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html',
    'W3C WAI',
    'Understanding SC 1.4.10: Reflow',
    '규범이 아닌 해설 문서',
    'Informative explanation, not normative',
  ),
};
