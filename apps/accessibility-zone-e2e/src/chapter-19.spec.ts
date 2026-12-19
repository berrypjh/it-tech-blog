import { expect, type Page, test, type TestInfo } from '@playwright/test';
import { getAxeResults, injectAxe } from 'axe-playwright';

import { tabKey } from './keys';

/**
 * 19장 여섯 페이지(19.1~19.6) 검사. 19.6의 다음 페이지는 20.1이다.
 * 결함 A · B는 이 파일의 고정 문서에서만 실행한다. 그 검사는 결함이 관찰되는 것을 기대하는 고정 검사이고,
 * 실제 제품이 만족해야 하는 긍정 단언은 19.2 · 19.3의 실제 버튼(C)에 둔다.
 * axe 결과는 도구의 결과다. 통과 조건은 미리 정한 대상과 상태에 두고, 빈 violations만으로 통과시키지 않는다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다. 이 검사는 어떤 보조기술의 결과도 증명하지 않는다.
 */
type Entry = {
  id: string;
  practices: number;
  ko: { label: string; h1: string };
  en: { label: string; h1: string };
};

const pages: Entry[] = [
  {
    id: 'detection-coverage',
    practices: 0,
    ko: {
      label: '19.1 검사 방법별 탐지 범위',
      h1: 'Lint · DOM 검사 · 브라우저 검사 · 사용자 평가의 탐지 범위',
    },
    en: {
      label: '19.1 What each check detects',
      h1: 'What lint, DOM checks, browser checks, and user evaluation can detect',
    },
  },
  {
    id: 'axe-playwright-checks',
    practices: 1,
    ko: {
      label: '19.2 axe와 Playwright 검사',
      h1: 'axe와 Playwright로 페이지와 동적 상태 검사하기',
    },
    en: {
      label: '19.2 axe and Playwright checks',
      h1: 'Checking pages and dynamic states with axe and Playwright',
    },
  },
  {
    id: 'behavior-tests',
    practices: 1,
    ko: {
      label: '19.3 행동으로 검증하기',
      h1: '역할 · 이름 · 상태 · 키보드 · 포커스를 행동으로 검증하기',
    },
    en: {
      label: '19.3 Verifying through behavior',
      h1: 'Verifying role, name, state, keyboard, and focus through behavior',
    },
  },
  {
    id: 'storybook-checks',
    practices: 0,
    ko: {
      label: '19.4 Storybook의 변형과 조합',
      h1: 'Storybook에서 컴포넌트 변형 · 조합 · 소비 화면 검사하기',
    },
    en: {
      label: '19.4 Variants and combinations in Storybook',
      h1: 'Checking component variants, combinations, and consumer screens in Storybook',
    },
  },
  {
    id: 'manual-checks',
    practices: 0,
    ko: {
      label: '19.5 수동 검사 점검표',
      h1: '확대 · Reflow · 대비 · 모션 · 터치 · 콘텐츠를 수동 검사하기',
    },
    en: {
      label: '19.5 Manual checklist',
      h1: 'Manually checking zoom, reflow, contrast, motion, touch, and content',
    },
  },
  {
    id: 'evidence-management',
    practices: 1,
    ko: {
      label: '19.6 판정과 회귀 근거',
      h1: 'ACT 판정 · 미확인 결과 · 오탐 · 예외와 회귀 근거 관리하기',
    },
    en: {
      label: '19.6 Outcomes and regression evidence',
      h1: 'Managing ACT outcomes, unconfirmed results, false positives, exceptions, and regression evidence',
    },
  },
];

/** 19.6 다음 페이지(20.1). */
const after = {
  id: 'accessibility-contracts',
  ko: {
    label: '20.1 접근성 계약 정의',
    h1: '의미 · 이름 · 상태 · 키보드 · 포커스 · 알림 계약 정의하기',
  },
  en: {
    label: '20.1 Defining accessibility contracts',
    h1: 'Defining contracts for meaning, name, state, keyboard, focus, and notifications',
  },
};

/** 실제 음소거 버튼(C)이 있는 페이지. */
const withToggle = ['axe-playwright-checks', 'behavior-tests'];

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const exercise = { ko: '실습', en: 'Exercise' };
const escaped = (text: string) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

/** 설정과 같은 경로(쿠키)로 언어를 정한다. 서버는 이 쿠키로 locale을 읽는다. */
const useLocale = (page: Page, locale: 'ko' | 'en') =>
  page.context().addCookies([{ name: 'locale', value: locale, url: 'http://localhost:4001' }]);

const main = (page: Page) => page.getByRole('main');

/** 문서 전체의 중복 id 수. */
const duplicateIds = (page: Page) =>
  page.evaluate(
    "(() => { const ids = [...document.querySelectorAll('[id]')].map((el) => el.id); return ids.length - new Set(ids).size; })()",
  ) as Promise<number>;

const NAME = 'S17 알림 음소거';
const TARGET = '#s17-mute';
const AXE_VERSION = '4.11.3';
const nameRule = { runOnly: { type: 'rule' as const, values: ['button-name'] } };

type AxeResults = Awaited<ReturnType<typeof getAxeResults>>;
type AxeResult = AxeResults['violations'][number];

/** 한 규칙의 결과에서 대상 선택자만 꺼낸다. 그 규칙이 배열에 없으면 빈 배열이다. */
const targetsOf = (results: AxeResult[], rule: string) =>
  results
    .filter((result) => result.id === rule)
    .flatMap((result) => result.nodes.map((n) => n.target));

/** 요소의 HTML 조각을 뺀 결과 요약. 규칙 id · 영향 · 도움말 · 대상만 남긴다. */
const brief = (results: AxeResult[]) =>
  results.map(({ id, impact, help, nodes }) => ({
    id,
    impact,
    help,
    targets: nodes.map((node) => node.target),
  }));

const attach = (testInfo: TestInfo, name: string, state: string, scope: string, r: AxeResults) =>
  testInfo.attach(name, {
    contentType: 'application/json',
    body: JSON.stringify(
      {
        scope,
        state,
        engine: r.testEngine,
        timestamp: r.timestamp,
        violations: brief(r.violations),
        incomplete: brief(r.incomplete),
        passes: r.passes.map((result) => result.id),
        inapplicable: r.inapplicable.map((result) => result.id),
      },
      null,
      2,
    ),
  });

/** 외부 입력이 없는 최소 문서. 언어 · 문서 제목 · main · 대상 하나만 둔다. */
const fixture = (button: string) => `<!doctype html>
<html lang="ko">
  <head><meta charset="utf-8" /><title>S17 알림 설정 (고정 검사 문서)</title></head>
  <body><main><h1>S17 알림 설정</h1>${button}</main></body>
</html>`;

const fixtureA = fixture(
  '<button id="s17-mute" type="button" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M4 9h4l5-4v14l-5-4H4z" /></svg></button>',
);
const fixtureB = fixture(
  `<button id="s17-mute" type="button" aria-pressed="false">${NAME}</button>`,
);

/** 새 문서를 열고 그 문서에 axe를 넣는다. 이전 문서의 주입은 쓰지 않는다. */
const openFixture = async (page: Page, html: string) => {
  await page.setContent(html);
  await injectAxe(page);
  expect(await page.evaluate("typeof window.axe?.run === 'function'")).toBe(true);
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 19.1 to 19.6 next links have the right name, href, and destination, and 19.6 leads to 20.1`, async ({
    page,
  }) => {
    test.slow();
    await useLocale(page, locale);
    const chain = [...pages, after];
    for (const [i, entry] of pages.entries()) {
      const target = chain[i + 1];
      await page.goto(url(entry.id));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
      const next = page.getByRole('navigation', { name: nextNav[locale] }).getByRole('link');
      await expect(next).toHaveAccessibleName(escaped(target[locale].label));
      await expect(next).toHaveAttribute('href', url(target.id));
      await next.click();
      await expect(page).toHaveURL(new RegExp(`${url(target.id)}$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(target[locale].h1);
    }
  });

  test(`${locale}: the menu lists six chapter 19 pages, and each title, eyebrow, and exercise count matches`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const eyebrow = {
      ko: (n: number) => `19장 · ${n} / 6`,
      en: (n: number) => `Chapter 19 · ${n} of 6`,
    };
    for (const [i, entry] of pages.entries()) {
      await page.goto(url(entry.id));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(main(page).getByText(eyebrow[locale](i + 1), { exact: true })).toBeVisible();
      const nav = page.getByRole('navigation', { name: menu[locale] });
      await expect(nav.getByRole('link', { name: /^19\./ })).toHaveCount(pages.length);
      await expect(nav.getByRole('link', { name: /^18\./ })).toHaveCount(6);
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
      await expect(
        main(page)
          .locator('strong')
          .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
      ).toHaveCount(entry.practices);
      await expect(main(page).locator(TARGET)).toHaveCount(Number(withToggle.includes(entry.id)));
    }
  });

  for (const entry of pages) {
    test(`${entry.id}: ${locale} at 320 CSS pixels has no page-level horizontal scroll`, async ({
      page,
    }) => {
      await useLocale(page, locale);
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(url(entry.id));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
      const overflow = await page.evaluate(
        "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
      );
      expect(overflow).toBe(false);
    });
  }
}

for (const entry of pages) {
  test(`${entry.id}: unique ids, and every TOC link points to one existing section`, async ({
    page,
  }) => {
    await page.goto(url(entry.id));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
    expect(await duplicateIds(page)).toBe(0);
    const hrefs = (await page
      .locator('nav[aria-labelledby="toc-heading"] a')
      .evaluateAll("(links) => links.map((a) => a.getAttribute('href'))")) as string[];
    expect(hrefs.length).toBeGreaterThan(2);
    for (const href of hrefs) {
      await expect(page.locator(href)).toHaveCount(1);
    }
  });
}

test('19.1: defects A and B are shown as code only, and the solution table opens with the keyboard', async ({
  page,
}) => {
  await page.goto(url('detection-coverage'));
  const section = main(page).locator('section[aria-labelledby="predict-misses"]');
  // A · B는 조작할 수 있는 버튼으로 두지 않는다. 이 섹션의 버튼은 코드 복사 버튼뿐이다.
  await expect(section.locator('[aria-pressed]')).toHaveCount(0);
  await expect(section.locator('pre')).toHaveCount(2);
  const solution = section.locator('details');
  await expect(solution).not.toHaveAttribute('open', '');
  await solution.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(solution).toHaveAttribute('open', '');
  await expect(solution.getByRole('table')).toBeVisible();
  await expect(solution.getByText('교육용 예상', { exact: false }).first()).toBeVisible();
});

test('fixed defect A: the button-name rule reports the nameless button as a violation', async ({
  page,
}, testInfo) => {
  await openFixture(page, fixtureA);
  const results = await getAxeResults(page, TARGET, nameRule);
  await attach(
    testInfo,
    'axe-fixture-a',
    'aria-pressed=false',
    `${TARGET}, button-name only`,
    results,
  );
  expect(results.testEngine.version).toBe(AXE_VERSION);
  // 결함 A가 관찰되는 것을 기대한다: 이 대상이 violations에 있고 passes에는 없다.
  expect(targetsOf(results.violations, 'button-name')).toEqual([[TARGET]]);
  expect(targetsOf(results.passes, 'button-name')).toEqual([]);
  expect(targetsOf(results.incomplete, 'button-name')).toEqual([]);
  // 역할과 이름으로는 이 버튼을 찾을 수 없다.
  await expect(page.getByRole('button', { name: NAME, exact: true })).toHaveCount(0);
  await expect(page.getByRole('button')).toHaveCount(1);
});

test('fixed defect B: the button-name rule passes the same target, and keys leave aria-pressed at false', async ({
  page,
  browserName,
}, testInfo) => {
  await openFixture(page, fixtureB);
  const results = await getAxeResults(page, TARGET, nameRule);
  await attach(
    testInfo,
    'axe-fixture-b',
    'aria-pressed=false',
    `${TARGET}, button-name only`,
    results,
  );
  // 이름 규칙은 이 대상을 실제로 평가했고, 만족한다고 답한다.
  expect(targetsOf(results.passes, 'button-name')).toEqual([[TARGET]]);
  expect(targetsOf(results.violations, 'button-name')).toEqual([]);
  expect(targetsOf(results.incomplete, 'button-name')).toEqual([]);

  // 같은 버튼을 19.3의 경로로 구동한다. 이름이 있어 도달 단계는 만족하고, Enter에서 어긋난다.
  const toggle = page.getByRole('button', { name: NAME, exact: true });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press(tabKey(browserName));
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
});

test('19.2: the real button is evaluated and passes button-name in both states, and the whole document is checked in each state', async ({
  page,
}, testInfo) => {
  test.slow();
  await page.goto(url('axe-playwright-checks'));
  await injectAxe(page);
  const toggle = main(page).getByRole('button', { name: NAME, exact: true });
  const state = main(page).locator('#s17-mute-state');
  // 검사 범위의 경계를 적어 둔다. 이 페이지에는 프레임과 shadow root가 없다.
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(
    await page.evaluate("[...document.querySelectorAll('*')].filter((el) => el.shadowRoot).length"),
  ).toBe(0);

  const checkState = async (pressed: string, text: string) => {
    await expect(toggle).toHaveAttribute('aria-pressed', pressed);
    await expect(state).toHaveText(text);

    // 데모의 특정 규칙 검사: 이 버튼이 실제로 평가되어 passes에 있어야 한다.
    const one = await getAxeResults(page, TARGET, nameRule);
    await attach(
      testInfo,
      `axe-19-2-button-${pressed}`,
      `aria-pressed=${pressed}`,
      `${TARGET}, button-name only`,
      one,
    );
    expect(one.testEngine.version).toBe(AXE_VERSION);
    expect(targetsOf(one.passes, 'button-name')).toEqual([[TARGET]]);
    expect(targetsOf(one.violations, 'button-name')).toEqual([]);
    expect(targetsOf(one.incomplete, 'button-name')).toEqual([]);

    // 문서 전체 검사: 기본 규칙 전체. 결과 요약을 첨부하고, 위반이 있으면 숨기지 않고 실패한다.
    const all = await getAxeResults(page);
    await attach(
      testInfo,
      `axe-19-2-document-${pressed}`,
      `aria-pressed=${pressed}`,
      'document, default rules',
      all,
    );
    for (const list of [all.violations, all.passes, all.incomplete, all.inapplicable]) {
      expect(Array.isArray(list)).toBe(true);
    }
    expect(targetsOf(all.passes, 'button-name')).toContainEqual([TARGET]);
    expect(brief(all.violations)).toEqual([]);
  };

  await checkState('false', '현재 상태: 음소거 해제');
  // 고정 시간을 기다리지 않는다. 다음 검사는 보이는 상태와 문구를 기다린 뒤 돈다.
  await toggle.click();
  await checkState('true', '현재 상태: 음소거 적용');
});

test('19.2: the name stays the same while aria-pressed, the state text, and the observed values change together', async ({
  page,
}) => {
  await page.goto(url('axe-playwright-checks'));
  const toggle = main(page).getByRole('button', { name: NAME, exact: true });
  const state = main(page).locator('#s17-mute-state');
  const frame = main(page).locator('section[aria-labelledby="state-practice"]');
  await expect(state).toHaveText('현재 상태: 음소거 해제');
  await expect(frame.locator('dd').nth(0)).toHaveText('false');
  await toggle.click();
  await expect(toggle).toHaveAccessibleName(NAME);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(state).toHaveText('현재 상태: 음소거 적용');
  await expect(frame.locator('dd').nth(0)).toHaveText('true');
  await expect(frame.locator('dd').nth(1)).toHaveText('현재 상태: 음소거 적용');
  // 상태 문구는 live 영역이 아니고, 이 실습에는 전환 횟수를 두지 않는다.
  await expect(frame.locator('[aria-live], [role="status"], [role="alert"]')).toHaveCount(0);
  await expect(frame.locator('#s17-mute-count')).toHaveCount(0);
  await frame.getByRole('button', { name: '처음 상태로', exact: true }).click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(state).toHaveText('현재 상태: 음소거 해제');
});

test('19.3: Tab reaches the toggle, Enter, Space, and click each toggle once, and focus stays after keys', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('behavior-tests'));
  const frame = main(page).locator('section[aria-labelledby="path-practice"]');
  const reset = frame.getByRole('button', { name: '처음 상태로', exact: true });
  const toggle = frame.getByRole('button', { name: NAME, exact: true });
  const state = frame.locator('#s17-mute-state');
  const count = frame.locator('#s17-mute-count code');
  const expectStep = async (pressed: string, text: string, times: string) => {
    await expect(toggle).toHaveAttribute('aria-pressed', pressed);
    await expect(toggle).toHaveAccessibleName(NAME);
    await expect(state).toHaveText(text);
    await expect(count).toHaveText(times);
  };

  await expect(toggle).toHaveRole('button');
  // 1: 출발점만 정한다. 이 뒤의 이동은 실제 Tab이다.
  await reset.focus();
  await expectStep('false', '현재 상태: 음소거 해제', '0');
  // 2
  await page.keyboard.press(tab);
  await expect(toggle).toBeFocused();
  await expectStep('false', '현재 상태: 음소거 해제', '0');
  // 3
  await page.keyboard.press('Enter');
  await expectStep('true', '현재 상태: 음소거 적용', '1');
  await expect(toggle).toBeFocused();
  // 4
  await page.keyboard.press('Space');
  await expectStep('false', '현재 상태: 음소거 해제', '2');
  await expect(toggle).toBeFocused();
  // 5: 다음 조작 요소는 풀이 보기다.
  await page.keyboard.press(tab);
  await expect(toggle).not.toBeFocused();
  await expect(frame.locator('summary')).toBeFocused();
  await expectStep('false', '현재 상태: 음소거 해제', '2');
  // 6
  await page.keyboard.press(`Shift+${tab}`);
  await expect(toggle).toBeFocused();
  // 7: 클릭 뒤의 초점은 엔진마다 다를 수 있어 단언하지 않고 관찰값으로 남긴다.
  await toggle.click();
  await expectStep('true', '현재 상태: 음소거 적용', '3');
  test.info().annotations.push({
    type: 'observation',
    description: `focus on the toggle after click (${browserName}): ${await toggle.evaluate('(el) => el === document.activeElement')}`,
  });

  // 반복과 초기화: 처음 상태로 돌린 뒤 같은 입력이 같은 값을 낸다.
  await reset.click();
  await expectStep('false', '현재 상태: 음소거 해제', '0');
  await reset.focus();
  await page.keyboard.press(tab);
  await page.keyboard.press('Enter');
  await expectStep('true', '현재 상태: 음소거 적용', '1');
  await expect(toggle).toBeFocused();
});

test('19.3: the observed panel follows the DOM, the 12.1 link reaches its exercise, and the snapshot matches as supporting evidence', async ({
  page,
}) => {
  await page.goto(url('behavior-tests'));
  const frame = main(page).locator('section[aria-labelledby="path-practice"]');
  const toggle = frame.getByRole('button', { name: NAME, exact: true });
  await toggle.click();
  await expect(frame.locator('dd').nth(0)).toHaveText('true');
  await expect(frame.locator('dd').nth(1)).toHaveText('현재 상태: 음소거 적용');
  // 구조 회귀의 보조 증거일 뿐이다. 초점 · 발화 · 과업 완료는 이 줄이 증명하지 않는다.
  await expect(toggle).toMatchAriaSnapshot(`- button "${NAME}" [pressed=true]`);

  const link = main(page).locator('a[href="/accessibility/selection-controls#settings-practice"]');
  await expect(link).toHaveCount(1);
  await link.click();
  await expect(page).toHaveURL(/\/accessibility\/selection-controls#settings-practice$/);
  await expect(page.getByRole('button', { name: '알림음 음소거', exact: true })).toBeVisible();
});

test('19.3: the English page keeps the same contract with its own name', async ({
  page,
  browserName,
}) => {
  await useLocale(page, 'en');
  await page.goto(url('behavior-tests'));
  const frame = main(page).locator('section[aria-labelledby="path-practice"]');
  const toggle = frame.getByRole('button', { name: 'Mute S17 notifications', exact: true });
  await frame.getByRole('button', { name: 'Reset', exact: true }).focus();
  await page.keyboard.press(tabKey(browserName));
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toHaveAccessibleName('Mute S17 notifications');
  await expect(frame.locator('#s17-mute-state')).toHaveText('Current state: muted');
  await expect(frame.locator('#s17-mute-count code')).toHaveText('1');
});

/** B와 같은 최소 문서에 click 한 경로만 더한 C. 수정 전후를 같은 조건으로 견주는 데만 쓴다. */
const fixtureC = fixture(
  `<button id="s17-mute" type="button" aria-pressed="false" onclick="this.setAttribute('aria-pressed', String(this.getAttribute('aria-pressed') !== 'true'))">${NAME}</button>`,
);
const fixtureNoButton = fixture('<p>이 문서에는 버튼이 없습니다.</p>');

test('fixed C in the same minimal document: button-name passes as in B, and the same keys now change the state once each', async ({
  page,
  browserName,
}, testInfo) => {
  await openFixture(page, fixtureC);
  const results = await getAxeResults(page, TARGET, nameRule);
  await attach(
    testInfo,
    'axe-fixture-c',
    'aria-pressed=false',
    `${TARGET}, button-name only`,
    results,
  );
  // 규칙의 결과는 B와 같다. 달라지는 것은 동작이다.
  expect(targetsOf(results.passes, 'button-name')).toEqual([[TARGET]]);
  expect(targetsOf(results.violations, 'button-name')).toEqual([]);

  const toggle = page.getByRole('button', { name: NAME, exact: true });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press(tabKey(browserName));
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toHaveAccessibleName(NAME);
});

test('no target and not selected are different: a document without a button is inapplicable, and an unselected rule is in no array', async ({
  page,
}, testInfo) => {
  // 대상 없음: 규칙은 돌았지만 맞는 요소가 없다.
  await openFixture(page, fixtureNoButton);
  await expect(page.getByRole('button')).toHaveCount(0);
  const none = await getAxeResults(page, undefined, nameRule);
  await attach(testInfo, 'axe-no-button', 'no button', 'document, button-name only', none);
  expect(none.inapplicable.map((result) => result.id)).toEqual(['button-name']);
  expect(none.passes).toEqual([]);
  expect(none.violations).toEqual([]);
  expect(none.incomplete).toEqual([]);

  // 규칙 미선택: 이름 없는 A에 다른 규칙만 돌리면 button-name은 어느 배열에도 없다. 통과가 아니라 검사하지 않은 것이다.
  await openFixture(page, fixtureA);
  const other = await getAxeResults(page, undefined, {
    runOnly: { type: 'rule' as const, values: ['document-title'] },
  });
  await attach(
    testInfo,
    'axe-rule-not-selected',
    'defect A',
    'document, document-title only',
    other,
  );
  const ids = [other.violations, other.passes, other.incomplete, other.inapplicable].flatMap(
    (list) => list.map((result) => result.id),
  );
  expect(ids).toEqual(['document-title']);
  expect(other.violations).toEqual([]);
});

test('19.4 and 19.5 read without an exercise: tables and code only, with no inputs and no running story', async ({
  page,
}) => {
  for (const id of ['storybook-checks', 'manual-checks']) {
    await page.goto(url(id));
    await expect(main(page).locator('textarea, input, select, iframe')).toHaveCount(0);
    await expect(main(page).locator('[aria-pressed]')).toHaveCount(0);
  }
  // 19.5의 점검표는 열 줄이고, 마지막 칸은 비어 있는 기록 칸이다.
  const checklist = main(page).getByRole('table', { name: '음소거 버튼의 수동 점검표' });
  await expect(checklist.locator('tbody tr')).toHaveCount(10);
  await expect(checklist.getByRole('columnheader')).toHaveCount(8);
  await expect(checklist.getByText('(직접 적기)', { exact: true })).toHaveCount(10);
  const target = main(page).locator('a[href="/accessibility/behavior-tests#path-practice"]');
  await expect(target).toHaveCount(1);
  await target.click();
  await expect(page).toHaveURL(/\/accessibility\/behavior-tests#path-practice$/);
  await expect(main(page).getByRole('button', { name: NAME, exact: true })).toBeVisible();

  await page.goto(url('storybook-checks'));
  await expect(
    main(page).getByRole('table', { name: '세 단계에서 더 확인할 것' }).locator('tbody tr'),
  ).toHaveCount(3);
});

const field = (page: Page, name: string) => main(page).getByRole('textbox', { name, exact: true });
const pick = (page: Page, name: string) => main(page).getByRole('combobox', { name, exact: true });
const tidy = (page: Page) => main(page).getByRole('button', { name: '근거 정리', exact: true });
const bundleSummary = (page: Page) =>
  main(page).locator('section[aria-labelledby="bundle-summary"]');

const fillBundle = async (page: Page) => {
  await field(page, '공통 과업').fill('키보드로 음소거 켜기');
  await field(page, '빌드 · 환경 · 대상 · 시점').fill('같은 최소 문서, 같은 브라우저');
  await pick(page, '규칙 결과 — 수정 전').selectOption({ label: '통과' });
  await pick(page, '규칙 결과 — 수정 후').selectOption({ label: '통과' });
  await field(page, '동작 관찰 — 수정 전').fill('Enter 뒤 false');
  await field(page, '동작 관찰 — 수정 후').fill('Enter 뒤 true');
  await field(page, '재검사 소유자와 조건').fill('담당자, 마크업이 바뀌면');
};

test('19.6: the five outcomes are separate rows and separate choices, and nothing is chosen by default', async ({
  page,
}) => {
  await page.goto(url('evidence-management'));
  const table = main(page).getByRole('table', {
    name: '다섯 결과와 사례 (정의는 ACT 원문, 사례는 교육용)',
  });
  await expect(table.locator('tbody tr')).toHaveCount(5);
  for (const outcome of ['failed', 'passed', 'inapplicable', 'cantTell', 'untested']) {
    await expect(table.getByText(`(${outcome})`, { exact: false })).toHaveCount(1);
  }
  for (const name of ['규칙 결과 — 수정 전', '규칙 결과 — 수정 후', '수동 · 보조기술 점검']) {
    await expect(pick(page, name)).toHaveValue('');
  }
  await expect(pick(page, '규칙 결과 — 수정 전').locator('option')).toHaveText([
    '선택하세요',
    '통과',
    '실패',
    '해당 없음',
    '판단 불가',
    '미검사',
  ]);
  // 결과 칸과 미실행 사유 칸은 고르기 전에는 없다.
  await expect(field(page, '수동 · 보조기술 결과')).toHaveCount(0);
  await expect(field(page, '미실행 사유와 다음 시도')).toHaveCount(0);
});

test('19.6 missing fields: the named summary takes focus, its link goes to the field, and the optional field is not asked for', async ({
  page,
}) => {
  await page.goto(url('evidence-management'));
  await tidy(page).click();
  const title = main(page).getByRole('heading', { name: '채울 칸이 8개 있습니다' });
  await expect(title).toBeFocused();
  await expect(bundleSummary(page)).toHaveCount(0);
  await expect(main(page).getByRole('link', { name: /^미확인 · 오탐 근거/ })).toHaveCount(0);

  await main(page).getByRole('link', { name: '규칙 결과 — 수정 전: 하나를 골라 주세요.' }).click();
  const before = pick(page, '규칙 결과 — 수정 전');
  await expect(before).toBeFocused();
  await expect(before).toHaveAttribute('aria-invalid', 'true');

  await fillBundle(page);
  await pick(page, '수동 · 보조기술 점검').selectOption({ label: '실행함' });
  await tidy(page).click();
  await expect(main(page).getByRole('heading', { name: '채울 칸이 1개 있습니다' })).toBeFocused();
  await main(page).getByRole('link', { name: '수동 · 보조기술 결과: 내용을 적어 주세요.' }).click();
  await expect(field(page, '수동 · 보조기술 결과')).toBeFocused();
});

test('19.6: an edit marks the old summary as stale, and switching to not run drops the old measured result', async ({
  page,
}) => {
  await page.goto(url('evidence-management'));
  await fillBundle(page);
  await pick(page, '수동 · 보조기술 점검').selectOption({ label: '실행함' });
  await field(page, '수동 · 보조기술 결과').fill('확대 400%에서 버튼이 보임');
  await tidy(page).click();
  await expect(main(page).getByRole('status')).toHaveText(
    '근거를 정리했습니다. 아래 글을 직접 선택해 복사하세요. 이 사이트에는 저장되지 않습니다.',
  );
  const heading = bundleSummary(page).getByRole('heading');
  const text = bundleSummary(page).locator('pre');
  await expect(heading).toHaveText('정리한 근거 (일반 텍스트)');
  await expect(text).toContainText('수동 · 보조기술 결과: 확대 400%에서 버튼이 보임');
  await expect(text).toContainText('미확인 · 오탐 근거 · 예외나 유예: (없음)');

  // 고치면 이전 글이 확정처럼 남지 않는다.
  await pick(page, '수동 · 보조기술 점검').selectOption({ label: '미실행' });
  await expect(heading).toHaveText('이전에 정리한 근거 (수정 전 내용)');
  await expect(main(page).getByRole('status')).toHaveText('');
  await expect(field(page, '수동 · 보조기술 결과')).toHaveCount(0);
  await field(page, '미실행 사유와 다음 시도').fill('기기 없음, 다음 주');
  await tidy(page).click();
  await expect(heading).toHaveText('정리한 근거 (일반 텍스트)');
  await expect(text).toContainText('수동 · 보조기술 점검: 미실행');
  await expect(text).toContainText('미실행 사유와 다음 시도: 기기 없음, 다음 주');
  await expect(text).not.toContainText('확대 400%에서 버튼이 보임');
});

test('19.6: a waiver does not turn a failed outcome into a pass', async ({ page }) => {
  await page.goto(url('evidence-management'));
  await fillBundle(page);
  await pick(page, '규칙 결과 — 수정 후').selectOption({ label: '실패' });
  await pick(page, '수동 · 보조기술 점검').selectOption({ label: '미실행' });
  await field(page, '미실행 사유와 다음 시도').fill('유예 기간 뒤 실행');
  await field(page, '미확인 · 오탐 근거 · 예외나 유예').fill('유예: 다음 배포까지');
  await tidy(page).click();
  const text = bundleSummary(page).locator('pre');
  await expect(text).toContainText('규칙 결과 — 수정 후: 실패');
  await expect(text).toContainText('미확인 · 오탐 근거 · 예외나 유예: 유예: 다음 배포까지');
  await expect(text).not.toContainText('규칙 결과 — 수정 후: 통과');
});

test('19.6: cancelling the reset returns to the button and keeps the values, erasing clears them, and nothing is sent or stored', async ({
  page,
}) => {
  const requests: string[] = [];
  await page.goto(url('evidence-management'));
  page.on('request', (request) => requests.push(`${request.method()} ${request.url()}`));
  const stored = () =>
    page.evaluate(
      'JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie])',
    );
  const before = await stored();
  await fillBundle(page);
  const task = field(page, '공통 과업');

  const reset = main(page).getByRole('button', { name: '초기화', exact: true });
  await reset.click();
  const confirm = main(page).getByRole('group', {
    name: '입력한 근거와 정리한 글을 모두 지울까요?',
  });
  const cancel = confirm.getByRole('button', { name: '취소', exact: true });
  await expect(cancel).toBeFocused();
  await cancel.click();
  await expect(confirm).toHaveCount(0);
  await expect(reset).toBeFocused();
  await expect(task).toHaveValue('키보드로 음소거 켜기');

  await pick(page, '수동 · 보조기술 점검').selectOption({ label: '미실행' });
  await field(page, '미실행 사유와 다음 시도').fill('기기 없음');
  await tidy(page).click();
  await expect(bundleSummary(page)).toHaveCount(1);
  // 정리는 주소와 브라우저 저장소를 바꾸지 않고 요청을 보내지 않는다.
  await expect(page).toHaveURL(new RegExp(`${url('evidence-management')}$`));
  expect(requests.filter((line) => !line.startsWith('GET '))).toEqual([]);
  expect(await stored()).toBe(before);

  await reset.click();
  await confirm.getByRole('button', { name: '모두 지우기', exact: true }).click();
  await expect(task).toHaveValue('');
  await expect(task).toBeFocused();
  await expect(bundleSummary(page)).toHaveCount(0);
  await expect(main(page).getByRole('status')).toHaveText('입력과 정리한 글을 모두 지웠습니다.');
});

test('19.6: the blank form and the example solution stand apart from what is typed, and the English form has its own labels', async ({
  page,
}) => {
  await page.goto(url('evidence-management'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  await expect(section.locator('pre').first()).toContainText('(미실행이면) 사유와 다음 시도:');
  await field(page, '공통 과업').fill('내가 적은 과업');
  const reveal = section.locator('details');
  await reveal.locator('summary').click();
  await expect(reveal.locator('pre')).toContainText('(예시 풀이)');
  await expect(reveal.locator('pre')).not.toContainText('내가 적은 과업');
  await expect(field(page, '공통 과업')).toHaveValue('내가 적은 과업');
  await expect(
    section.locator('a[href="/accessibility/evidence-comparison#final-task"]'),
  ).toHaveCount(1);

  await useLocale(page, 'en');
  await page.goto(url('evidence-management'));
  await expect(pick(page, 'Rule outcome — before the fix').locator('option')).toHaveText([
    'Choose',
    'Passed',
    'Failed',
    'Inapplicable',
    'Cannot tell',
    'Untested',
  ]);
  await main(page).getByRole('button', { name: 'Tidy the evidence', exact: true }).click();
  await expect(main(page).getByRole('heading', { name: '8 fields to fill in' })).toBeFocused();
});
