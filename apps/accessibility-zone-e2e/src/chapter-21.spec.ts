import { expect, type Page, test, type TestInfo } from '@playwright/test';
import { getAxeResults, injectAxe } from 'axe-playwright';

import { tabKey } from './keys';

/**
 * 21장 여섯 페이지(21.1~21.6) 검사. 21.6은 22.1로 이어진다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 이 검사는 DOM의 글자 · 링크 · 선택 상태만 본다. 보조기술의 결과나 실제 감사 결과는 증명하지 않는다.
 */
type Entry = {
  id: string;
  practices: number;
  ko: { label: string; h1: string };
  en: { label: string; h1: string };
};

const pages: Entry[] = [
  {
    id: 'report-reproduction',
    practices: 0,
    ko: {
      label: '21.1 제보를 최소 재현으로',
      h1: '사용자 제보를 최소 재현과 기대 · 실제 동작으로 바꾸기',
    },
    en: {
      label: '21.1 From report to reproduction',
      h1: 'Turning a user report into a minimal reproduction with expected and actual behavior',
    },
  },
  {
    id: 'cause-layers',
    practices: 0,
    ko: {
      label: '21.2 원인 계층 찾기',
      h1: 'HTML · CSS · ARIA · 포커스 · 상태 · 플랫폼 중 원인 계층 찾기',
    },
    en: {
      label: '21.2 Finding the cause layer',
      h1: 'Finding the cause layer among HTML, CSS, ARIA, focus, state, and platform',
    },
  },
  {
    id: 'audit-scope-and-sample',
    practices: 1,
    ko: {
      label: '21.3 감사 범위와 표본',
      h1: 'WCAG-EM으로 범위 · 대표 표본 · 완전한 과정 정하기',
    },
    en: {
      label: '21.3 Audit scope and sample',
      h1: 'Setting scope, representative sample, and complete processes with WCAG-EM',
    },
  },
  {
    id: 'wcag-kwcag-records',
    practices: 0,
    ko: {
      label: '21.4 기준별 판정 기록',
      h1: 'WCAG와 KWCAG의 판정 · 예외 · 미확인을 각각 기록하기',
    },
    en: {
      label: '21.4 Verdict records per standard',
      h1: 'Recording verdicts, exceptions, and unknowns separately for WCAG and KWCAG',
    },
  },
  {
    id: 'remediation-priority',
    practices: 0,
    ko: {
      label: '21.5 개선 순서 정하기',
      h1: '과업 차단 · 사용자 영향 · 빈도 · 확산 범위로 개선 순서 정하기',
    },
    en: {
      label: '21.5 Ordering fixes',
      h1: 'Ordering fixes by task blocking, user impact, frequency, and spread',
    },
  },
  {
    id: 'retest-and-platform-reports',
    practices: 0,
    ko: {
      label: '21.6 재검증 보고와 플랫폼 제보',
      h1: '수정 · 재검증 · 잔여 위험을 보고하고 플랫폼 결함 제보하기',
    },
    en: {
      label: '21.6 Retest reports and platform reports',
      h1: 'Reporting fixes, retests, and residual risk, and reporting platform defects',
    },
  },
];

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const exercise = { ko: '실습', en: 'Exercise' };
const listen = { ko: '이 페이지 듣기', en: 'Listen to this page' };

/** 21.6 다음 페이지. 22장의 나머지는 chapter-22.spec.ts가 본다. */
const after = {
  id: 'participant-evaluation',
  ko: {
    label: '22.1 당사자와 과업 평가',
    h1: '장애 당사자와 과업을 평가하고 관찰을 개선 요구로 바꾸기',
  },
  en: {
    label: '22.1 Evaluating tasks with users',
    h1: 'Evaluating tasks with disabled people and turning observations into improvement requirements',
  },
};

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

const table = (page: Page, name: string) => main(page).getByRole('table', { name, exact: true });

/** 설정과 같은 경로(쿠키)로 테마를 정한다. */
const useTheme = (page: Page, theme: 'light' | 'dark') =>
  page.context().addCookies([{ name: 'theme', value: theme, url: 'http://localhost:4001' }]);

type AxeResults = Awaited<ReturnType<typeof getAxeResults>>;
type AxeResult = AxeResults['violations'][number];

/** 요소의 HTML 조각을 뺀 결과 요약. 규칙 id · 영향 · 도움말 · 대상만 남긴다. */
const brief = (results: AxeResult[]) =>
  results.map(({ id, impact, help, nodes }) => ({
    id,
    impact,
    help,
    targets: nodes.map((node) => node.target),
  }));

/** axe 결과 요약을 첨부한다. 검출 0건은 적합 판정이 아니고, 이 범위와 상태에서 도구가 낸 결과다. */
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

/** 본문 안에서 그 페이지로 가는 링크. */
const linkTo = (page: Page, target: string) => main(page).locator(`a[href^="${url(target)}"]`);

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 21.1 to 21.6 next links have the right name, href, and destination, and 21.6 leads to 22.1`, async ({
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

  test(`${locale}: the menu lists six chapter 21 pages and links to 22.1, and each title, eyebrow, listen button, and exercise count matches`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const eyebrow = {
      ko: (n: number) => `21장 · ${n} / 6`,
      en: (n: number) => `Chapter 21 · ${n} of 6`,
    };
    for (const [i, entry] of pages.entries()) {
      await page.goto(url(entry.id));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(main(page).getByText(eyebrow[locale](i + 1), { exact: true })).toBeVisible();
      await expect(
        main(page).getByRole('button', { name: listen[locale], exact: true }),
      ).toBeVisible();
      const nav = page.getByRole('navigation', { name: menu[locale] });
      await expect(nav.getByRole('link', { name: /^21\./ })).toHaveCount(pages.length);
      await expect(
        nav.getByRole('link', { name: after[locale].label, exact: true }),
      ).toHaveAttribute('href', url(after.id));
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
      await expect(
        main(page)
          .locator('strong')
          .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
      ).toHaveCount(entry.practices);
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
  test(`${entry.id}: a direct visit leaves no hydration warning or page error`, async ({
    page,
  }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
        problems.push(message.text());
    });
    await page.goto(url(entry.id));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
    await expect(page.locator('main#main-content')).toHaveCount(1);
    await page.getByRole('button', { name: '설정', exact: true }).click();
    await expect(page.getByRole('button', { name: '라이트', exact: true })).toBeVisible();
    expect(problems).toEqual([]);
  });

  test(`${entry.id}: unique ids, every TOC link points to one existing section`, async ({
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

test('21.1: the report becomes an eleven-cell record, and the first failure is picking the target', async ({
  page,
}) => {
  await page.goto(url('report-reproduction'));
  await expect(main(page).getByText('가상 사례 EVT-17', { exact: true })).toBeVisible();
  await expect(linkTo(page, 'ownership-and-regression')).toHaveAttribute(
    'href',
    `${url('ownership-and-regression')}#final-task`,
  );

  const missing = main(page).getByRole('table', { name: '제보 한 줄에 있는 것과 없는 것' });
  await expect(missing.locator('tbody tr')).toHaveCount(6);

  const blank = main(page).locator('section[aria-labelledby="reproduction-record"] pre');
  for (const item of ['사용자 목표', '최소 재현 단계', '처음 실패한 단계', '확인 못 한 조건']) {
    await expect(blank).toContainText(`| ${item} | |`);
  }

  const record = main(page).getByRole('table', { name: 'EVT-17 재현 기록 (가상의 채운 예)' });
  await expect(record.locator('tbody tr')).toHaveCount(11);
  await expect(record.locator('tbody tr').filter({ hasText: '처음 실패한 단계' })).toContainText(
    '대상을 고르지 못함',
  );
  await expect(record.locator('tbody tr').filter({ hasText: '실제 관찰과 출처' })).toContainText(
    '직접 관찰: 미실행',
  );
  await expect(linkTo(page, 'evidence-comparison')).toHaveAttribute(
    'href',
    `${url('evidence-comparison')}#final-task`,
  );
});

test('21.1: one row makes the distinction problem disappear, two rows keep it, and not reproduced is not a dismissal', async ({
  page,
}) => {
  await page.goto(url('report-reproduction'));
  const table = main(page).getByRole('table', { name: '줄여도 되는 것과 줄이면 안 되는 것' });
  const rows = table.locator('tbody tr');
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(0)).toContainText('행 하나');
  await expect(rows.nth(0).locator('td').nth(1)).toHaveText('사라짐');
  await expect(rows.nth(1)).toContainText('행 둘');
  await expect(rows.nth(1).locator('td').nth(1)).toHaveText('남음');
  await expect(
    main(page).getByText('“재현 안 됨”은 기각이 아닙니다', { exact: true }),
  ).toBeVisible();
  await expect(linkTo(page, 'component-api-defaults')).toHaveAttribute(
    'href',
    `${url('component-api-defaults')}#api-practice`,
  );
  // 새로 조작할 화면이 없다.
  await expect(
    main(page).locator('section[aria-labelledby]').locator('input, select, textarea, button'),
  ).toHaveCount(0);
});

test('21.1: in English the counterexample reads the same', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('report-reproduction'));
  const rows = main(page)
    .getByRole('table', { name: 'What may be cut and what may not' })
    .locator('tbody tr');
  await expect(rows.nth(0).locator('td').nth(1)).toHaveText('Gone');
  await expect(rows.nth(1).locator('td').nth(1)).toHaveText('Remains');
});

test('21.2: six layers each have a refuting result, defective versions are code only, and the plan leaves results blank', async ({
  page,
}) => {
  await page.goto(url('cause-layers'));
  const layers = main(page).getByRole('table', {
    name: '계층별 원인 후보, 관찰할 값, 반증하는 다음 검사',
  });
  await expect(layers.locator('thead th')).toHaveCount(4);
  const rows = layers.locator('tbody tr');
  await expect(rows).toHaveCount(6);
  for (const [i, layer] of ['HTML', 'CSS', 'ARIA', '포커스', '상태', '플랫폼'].entries()) {
    await expect(rows.nth(i).locator('td').first()).toHaveText(layer);
    await expect(rows.nth(i).locator('td').nth(3)).not.toBeEmpty();
  }

  // A와 B는 글자로만 싣는다. 본문에 실행되는 음소거 버튼이 없다.
  const section = main(page).locator('section[aria-labelledby="cause-candidates"]');
  await expect(section.locator('pre')).toHaveCount(3);
  await expect(section.locator('pre').nth(1)).toContainText('aria-label="알림 음소거"');
  await expect(main(page).locator('section[aria-labelledby] button')).toHaveCount(0);

  const plan = main(page).getByRole('table', {
    name: '한 번에 하나씩 줄이는 순서 (예시 계획, 결과 칸은 직접 채움)',
  });
  await expect(plan.locator('tbody tr')).toHaveCount(6);
  for (const cell of await plan.locator('tbody tr td:last-child').all()) {
    await expect(cell).toHaveText('(직접 적기)');
  }
  await expect(linkTo(page, 'report-reproduction')).toHaveAttribute(
    'href',
    `${url('report-reproduction')}#reproduction-record`,
  );
});

test('21.2: the interim record keeps fact, hypothesis, and unknown in separate columns for A, B, and C', async ({
  page,
}) => {
  await page.goto(url('cause-layers'));
  const record = main(page).getByRole('table', { name: 'EVT-17 중간 기록: 코드만 읽은 시점' });
  await expect(record.locator('thead th')).toHaveText(['자료', '사실 (출처)', '가설', '미확인']);
  const rows = record.locator('tbody tr');
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(1).locator('td').nth(2)).toContainText('순서대로 읽으면 구별될 수 있다');
  await expect(rows.nth(2).locator('td').nth(3)).toContainText('실행된 적이 없음');
});

const stage = (page: Page, name: string) => main(page).getByRole('radio', { name, exact: true });

const expectSample = async (
  page: Page,
  count: string,
  included: string,
  added: string,
  missing: string,
) => {
  await expect(main(page).locator('#sample-count')).toHaveText(count);
  await expect(main(page).locator('#sample-included')).toHaveText(included);
  await expect(main(page).locator('#sample-added')).toHaveText(added);
  await expect(main(page).locator('#sample-missing')).toHaveText(missing);
};

const TEN = 'V01, V02, V03, V04, V05, V06, V07, V08, V09, V10';

test('21.3: WCAG-EM is placed as a methodology, the scope names an exclusion, and the static table reads 10, 11, 14', async ({
  page,
}) => {
  await page.goto(url('audit-scope-and-sample'));
  const place = main(page).getByRole('table', { name: '세 문서 · 제도의 자리' });
  await expect(place.locator('tbody tr').nth(1)).toContainText('W3C Group Note (2026-07-23)');
  await expect(place.locator('tbody tr').nth(1)).toContainText('평가 방법론');

  const steps = main(page).getByRole('table', {
    name: 'WCAG-EM 2.0의 다섯 단계와 가상 서비스의 예',
  });
  await expect(steps.locator('tbody tr')).toHaveCount(5);
  const scope = main(page).getByRole('table', { name: '1단계 범위 기록 (가상의 채운 예)' });
  await expect(scope.locator('tbody tr').filter({ hasText: '제외와 사유' })).toContainText(
    '결제 창',
  );

  const views = main(page).getByRole('table', { name: '표본에 든 뷰와 고른 근거 (가상)' });
  await expect(views.locator('tbody tr')).toHaveCount(14);
  await expect(views.locator('tbody tr').nth(10)).toContainText('무작위');

  const stages = main(page)
    .getByRole('table', { name: '표본의 세 단계: 10 → 11 → 14' })
    .locator('tbody tr');
  await expect(stages.locator('td:nth-child(3)')).toHaveText(['10', '11', '14']);
  await expect(stages.nth(1).locator('td').nth(4)).toHaveText('V12, V13, V14');

  // 재탐색 조건과 표본 수의 한계.
  const section = main(page).locator('section[aria-labelledby="sample-selection"]');
  await expect(section).toContainText('3단계로 돌아가 표본을 더하도록');
  await expect(section).toContainText('같은 뷰가 뽑히면 다른 뷰를 고르고');
  await expect(section).toContainText('2단계의 탐색 결과도 고칠 수 있다');
  await expect(section).toContainText('적합률이나 진행률로 쓰지 않습니다');
  await expect(main(page).locator(`a[href="${url('conformance')}#five-requirements"]`)).toHaveCount(
    1,
  );
});

test('21.3: the three stages show 10, 11, and 14 views, and switching back does not accumulate', async ({
  page,
}) => {
  await page.goto(url('audit-scope-and-sample'));
  const structured = stage(page, '구조화 표본만');
  const random = stage(page, '무작위 표본 추가');
  const process = stage(page, '완전한 과정 보완');

  await expect(structured).toBeChecked();
  await expectSample(page, '표본에 든 뷰: 10개', TEN, '없음', '없음');

  await random.check();
  await expectSample(page, '표본에 든 뷰: 11개', `${TEN}, V11`, 'V11', 'V12, V13, V14');
  await expect(main(page).locator('#sample-review')).toContainText('구조화 표본에 없던 유형');

  await process.check();
  await expectSample(
    page,
    '표본에 든 뷰: 14개',
    `${TEN}, V11, V12, V13, V14`,
    'V12, V13, V14',
    '없음',
  );

  // 거꾸로, 그리고 반복해서 골라도 그 단계의 값만 보인다.
  await structured.check();
  await expectSample(page, '표본에 든 뷰: 10개', TEN, '없음', '없음');
  await process.check();
  await process.check();
  await expectSample(
    page,
    '표본에 든 뷰: 14개',
    `${TEN}, V11, V12, V13, V14`,
    'V12, V13, V14',
    '없음',
  );
  await random.check();
  await expectSample(page, '표본에 든 뷰: 11개', `${TEN}, V11`, 'V11', 'V12, V13, V14');
});

test('21.3: Shift+Tab reaches the stages, arrow keys move through them, and Tab goes on to the solution', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('audit-scope-and-sample'));
  const frame = main(page).locator('section[aria-labelledby="sample-selection"]');
  const structured = stage(page, '구조화 표본만');
  const random = stage(page, '무작위 표본 추가');
  const process = stage(page, '완전한 과정 보완');
  const summary = frame.locator('details summary');
  const count = main(page).locator('#sample-count');

  // 출발점만 정한다. 이 뒤의 이동은 실제 키다. 라디오 묶음은 Tab 정지점이 하나다.
  await summary.focus();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(structured).toBeFocused();
  await expect(structured).toBeChecked();

  await page.keyboard.press('ArrowDown');
  await expect(random).toBeChecked();
  await expect(random).toBeFocused();
  await expect(count).toHaveText('표본에 든 뷰: 11개');
  await page.keyboard.press('ArrowDown');
  await expect(process).toBeChecked();
  await expect(process).toBeFocused();
  await expect(count).toHaveText('표본에 든 뷰: 14개');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  await expect(structured).toBeChecked();
  await expect(structured).toBeFocused();
  await expect(count).toHaveText('표본에 든 뷰: 10개');

  // 다음 조작 요소는 풀이 보기다. 선택은 초점이 떠나도 남는다.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press(tab);
  await expect(summary).toBeFocused();
  await expect(random).toBeChecked();
  await expect(count).toHaveText('표본에 든 뷰: 11개');
  await page.keyboard.press('Enter');
  await expect(frame.locator('details')).toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
});

test('21.3: axe on the exercise region in each of the three stages, after the region is known to be rendered', async ({
  page,
}, testInfo) => {
  test.slow();
  await page.goto(url('audit-scope-and-sample'));
  await injectAxe(page);
  const scope = 'section[aria-labelledby="sample-selection"]';
  const count = main(page).locator('#sample-count');
  const states: [string, string][] = [
    ['구조화 표본만', '표본에 든 뷰: 10개'],
    ['무작위 표본 추가', '표본에 든 뷰: 11개'],
    ['완전한 과정 보완', '표본에 든 뷰: 14개'],
  ];
  for (const [name, text] of states) {
    // 대상이 실제로 그 상태로 렌더됐는지 먼저 본다.
    await stage(page, name).check();
    await expect(main(page).locator(scope).getByRole('radio')).toHaveCount(3);
    await expect(count).toHaveText(text);

    // 범위: 실습이 든 섹션 하나, 기본 규칙 전체. 문서의 다른 부분과 대비 · 보조기술 결과는 이 검사가 말하지 않는다.
    const results = await getAxeResults(page, scope);
    await attach(testInfo, `axe-21-3-${text}`, name, `${scope}, default rules`, results);
    // 라디오가 실제로 평가됐어야 한다. 빈 violations만으로 통과시키지 않는다.
    expect(results.passes.map((result) => result.id)).toContain('label');
    expect(brief(results.violations)).toEqual([]);
  }
});

test('21.3: a TOC link moves to its section and the URL keeps the hash', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url('audit-scope-and-sample'));
  const link = page.locator('nav[aria-labelledby="toc-heading"] a[href="#sample-selection"]');
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/#sample-selection$/);
  await expect(page.locator('#sample-selection')).toBeInViewport();
  // 본문은 main#main-content 안에서 스크롤된다.
  expect(
    await page.evaluate("document.querySelector('main#main-content').scrollTop"),
  ).toBeGreaterThan(0);
});

test('21.3: with the light theme, reduced motion, and 320 CSS pixels the stages still read 10, 11, 14', async ({
  page,
}) => {
  await useTheme(page, 'light');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('audit-scope-and-sample'));
  await expect(page.locator('html')).toHaveClass(/light/);
  await expect(table(page, '표본의 세 단계: 10 → 11 → 14').locator('thead th')).toHaveText([
    '단계',
    '포함한 뷰',
    '수',
    '이 단계에서 더한 뷰',
    '아직 빠진 과정 단계',
  ]);
  await stage(page, '완전한 과정 보완').check();
  await expect(main(page).locator('#sample-count')).toHaveText('표본에 든 뷰: 14개');
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});

test('21.3: the exercise sends no request, and the solution opens from a summary', async ({
  page,
}) => {
  await page.goto(url('audit-scope-and-sample'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[2].ko.h1);
  const requests: string[] = [];
  page.on('request', (request) => {
    if (!['GET', 'HEAD'].includes(request.method())) requests.push(request.url());
  });
  await stage(page, '완전한 과정 보완').check();
  const frame = main(page).locator('section[aria-labelledby="sample-selection"]');
  const solution = frame.locator('details');
  await expect(solution).not.toHaveAttribute('open', '');
  await solution.locator('summary').click();
  await expect(solution).toContainText('단계는 쌓이지 않고 그 단계의 값만 보입니다');
  expect(requests).toEqual([]);
});

test('21.3: in English the stages read 10, 11, and 14 and long labels do not overflow at 320 CSS pixels', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('audit-scope-and-sample'));
  await expectSample(page, 'Views in the sample: 10', TEN, 'None', 'None');
  await stage(page, 'Add the random sample').check();
  await expectSample(page, 'Views in the sample: 11', `${TEN}, V11`, 'V11', 'V12, V13, V14');
  await stage(page, 'Complete the processes').check();
  await expectSample(
    page,
    'Views in the sample: 14',
    `${TEN}, V11, V12, V13, V14`,
    'V12, V13, V14',
    'None',
  );
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});

/** 표에서 첫 칸이 그 글자인 행. */
const rowOf = (page: Page, caption: string, first: string) =>
  table(page, caption)
    .locator('tbody tr')
    .filter({ has: page.locator('td:first-child', { hasText: new RegExp(`^${first}$`) }) });

test('21.4: four verdict words are defined, and not run, exception, and deferral are kept apart', async ({
  page,
}) => {
  await page.goto(url('wcag-kwcag-records'));
  await expect(table(page, '판정 기록 한 행의 열').locator('tbody tr')).toHaveCount(8);
  await expect(
    table(page, '이 프로젝트의 판정어 (예시 정책)').locator('tbody tr td:first-child'),
  ).toHaveText(['충족', '미충족', '해당 없음', '미확인']);
  const states = '판정이 아닌 세 가지 표시';
  await expect(rowOf(page, states, '미실행').locator('td').nth(1)).toContainText('확인 행위');
  await expect(rowOf(page, states, '제품팀이 일시 유예함').locator('td').nth(2)).toContainText(
    '미충족은 미충족으로 남음',
  );
});

test('21.4: with contrast 4.0:1 the WCAG verdict never changes while the KWCAG verdict follows the zoom evidence', async ({
  page,
}) => {
  await page.goto(url('wcag-kwcag-records'));
  const rows = table(page, '대비 4.0:1의 판정: 확대 조건의 증거에 따른 세 경우').locator(
    'tbody tr',
  );
  await expect(rows).toHaveCount(3);
  await expect(rows.locator('td:nth-child(2)')).toHaveText(['미충족', '미충족', '미충족']);
  await expect(rows.locator('td:nth-child(3)')).toHaveText(['미확인', '충족', '미충족']);

  const record = '보고서에 적는 두 행 (확대 증거가 아직 없는 경우)';
  await expect(rowOf(page, record, '판정').locator('td')).toHaveText(['판정', '미충족', '미확인']);
  await expect(rowOf(page, record, '측정 · 출처')).toContainText('4.0:1 (가정한 측정값)');

  const section = main(page).locator('section[aria-labelledby="contrast-evidence"]');
  await expect(section).toContainText('4.6:1이라면 두 행 모두 충족');
  await expect(section.locator(`a[href="${url('kwcag-and-wcag')}#compare-contrast"]`)).toHaveCount(
    1,
  );
  // 확대를 흉내 내는 조작이 없다.
  await expect(section.locator('button, input, select')).toHaveCount(0);
});

test('21.4: EVT-17 is recorded per criterion, an unrun check does not undo evidence, and KWCAG rows are not copied', async ({
  page,
}) => {
  await page.goto(url('wcag-kwcag-records'));
  const rows = table(page, 'EVT-17 판정 기록: WCAG 2.2 (W3C 권고, 2024-12-12)').locator('tbody tr');
  await expect(rows).toHaveCount(5);
  await expect(rows.locator('td:nth-child(5)')).toHaveText([
    '미충족',
    '해당 없음',
    '충족',
    '미확인',
    '충족',
  ]);
  await expect(rows.nth(0)).toContainText('4.1.2 Name, Role, Value (A)');
  await expect(rows.nth(0).locator('td').nth(5)).toContainText('미실행. 판정에는 영향 없음');
  await expect(
    table(page, 'EVT-17 판정 기록: KWCAG 2.2 (KS X OT0003:2022)').locator(
      'tbody tr td:nth-child(3)',
    ),
  ).toHaveText(['미확인', '미확인']);
});

test('21.4: in English the three contrast cases read the same', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('wcag-kwcag-records'));
  const rows = table(
    page,
    'Verdicts for contrast 4.0:1: three cases by evidence for the zoom condition',
  ).locator('tbody tr');
  await expect(rows.locator('td:nth-child(2)')).toHaveText(['Not met', 'Not met', 'Not met']);
  await expect(rows.locator('td:nth-child(3)')).toHaveText(['Unknown', 'Met', 'Not met']);
});

test('21.5: three findings share the same columns, unknown frequency is not zero, and four columns stay apart', async ({
  page,
}) => {
  await page.goto(url('remediation-priority'));
  const compare = '세 발견을 같은 열로 견주기 (가상의 값)';
  await expect(table(page, compare).locator('thead th')).toHaveCount(4);
  await expect(table(page, compare).locator('tbody tr')).toHaveCount(9);
  await expect(rowOf(page, compare, '관찰 수 / 시도 수').locator('td')).toHaveText([
    '관찰 수 / 시도 수',
    '제보 1건. 시도 수 모름',
    '평가자의 키보드 시도 2번 중 2번',
    '표본 14개 뷰 중 14개',
  ]);
  await expect(rowOf(page, compare, '대안과 동등성').locator('td').nth(2)).toHaveText('없음');
  await expect(
    main(page).getByText('빈도를 모른다는 것은 0이 아닙니다', { exact: true }),
  ).toBeVisible();

  const columns = table(page, '네 열을 따로 적은 표 (가상의 예시 판단)');
  await expect(columns.locator('thead th')).toHaveText([
    '발견',
    '심각도 (사용자에게 일어나는 일)',
    '배포 전 조치 순서와 근거',
    '기준 수준',
    '수정 비용',
  ]);
  await expect(columns.locator('tbody tr td:nth-child(3)')).toContainText(['2.', '1.', '3.']);
});

test('21.5: a deferral keeps the failure evidence, and the two solutions differ only for F-01', async ({
  page,
}) => {
  await page.goto(url('remediation-priority'));
  const waiver = 'F-03 유예 기록 (가상의 채운 예)';
  await expect(table(page, waiver).locator('tbody tr td:first-child')).toHaveText([
    '승인한 역할',
    '기한',
    '만료 시 조치',
    '임시 대안',
    '유지하는 증거',
  ]);
  await expect(
    main(page).locator(`a[href="${url('evidence-management')}#false-positives-and-waivers"]`),
  ).toHaveCount(1);

  for (const title of ['풀이 1: 대안이 남아 있을 때', '풀이 2: 대안이 사라질 때']) {
    await expect(main(page).getByRole('heading', { level: 3, name: title })).toBeVisible();
  }
  const both = '두 풀이의 비교';
  await expect(rowOf(page, both, 'F-01').locator('td')).toHaveText([
    'F-01',
    '2번째. 같은 배포 안에서 조치',
    '배포 전 반드시 조치. 미룰 수 없음',
  ]);
  // F-02와 F-03은 두 풀이에서 같다.
  for (const [id, order] of [
    ['F-02', '1번째. 배포 전 반드시 조치'],
    ['F-03', '3번째. 유예할 수 있음'],
  ]) {
    await expect(rowOf(page, both, id).locator('td')).toHaveText([id, order, order]);
  }
});

test('21.5: in English the two solutions are reachable at 320 CSS pixels', async ({ page }) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('remediation-priority'));
  for (const title of [
    'Solution 1: while the alternative remains',
    'Solution 2: when the alternative disappears',
  ]) {
    const heading = main(page).getByRole('heading', { level: 3, name: title });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
  }
  await expect(rowOf(page, 'Comparing the two solutions', 'F-01').locator('td').nth(2)).toHaveText(
    'Must be acted on before release. Cannot be postponed',
  );
});

test('21.6: the retest table keeps expectation, automated check, and observation apart and marks what was not run', async ({
  page,
}) => {
  await page.goto(url('retest-and-platform-reports'));
  const section = main(page).locator('section[aria-labelledby="fix-and-retest"]');
  await expect(section.locator('pre').nth(0)).not.toContainText('알림 음소거');
  await expect(section.locator('pre').nth(1)).toContainText('S17 알림 음소거');
  await expect(section.locator('pre').nth(1)).toContainText('aria-pressed="false"');

  const retest = table(page, 'F-01 재검증 상태표: 같은 조건에서 수정 전후');
  await expect(retest.locator('thead th')).toHaveText([
    '단계',
    '본문에 쓴 기대',
    '수정 전 (코드 판독)',
    '수정 후 자동 검사',
    '수정 후 실제 관찰',
  ]);
  const rows = retest.locator('tbody tr');
  await expect(rows).toHaveCount(4);
  await expect(rows.locator('td:nth-child(4)')).toHaveText(Array(4).fill('미실행'));
  await expect(rows.locator('td:nth-child(5)')).toHaveText(Array(4).fill('미실행'));
  await expect(rows.nth(1).locator('td').nth(1)).toContainText('S18은 false');
  await expect(rows.nth(2).locator('td').nth(1)).toHaveText(
    'S17은 false로 남음. 오류 글이 S17 버튼의 설명으로 이어짐. 초점은 S17 버튼에 남음',
  );
  await expect(rows.nth(3).locator('td').nth(1)).toHaveText('S17만 true. S18은 false');

  await expect(
    table(page, '재검증에서 따로 보는 다섯 문맥').locator('tbody tr td:first-child'),
  ).toContainText(['단일 화면', '목록', '이웃 행', '기존 키', '재진입']);
  await expect(
    table(page, '세 가지 근거는 서로 대신하지 못합니다').locator('tbody tr'),
  ).toHaveCount(3);
  await expect(table(page, '잔여 위험 기록 (가상의 채운 예)').locator('thead th')).toHaveText([
    '잔여 위험',
    '사용자에게 남을 수 있는 영향',
    '담당',
    '재검토 조건',
  ]);
  // 실행되는 음소거 버튼이 없다. 조작은 20.3 예제로 잇는다.
  await expect(main(page).locator('section[aria-labelledby] button')).toHaveCount(0);
  await expect(
    section.locator(`a[href="${url('component-api-defaults')}#api-practice"]`),
  ).toHaveCount(1);
});

test('21.6: the platform draft is a separate fictional case with rule-outs, minimal code, and comparison results', async ({
  page,
}) => {
  await page.goto(url('retest-and-platform-reports'));
  const section = main(page).locator('section[aria-labelledby="platform-report-draft"]');
  await expect(section).toContainText('별도의 가상 사례 P-01');
  await expect(
    table(page, '제보 전에 먼저 배제할 세 가지').locator('tbody tr td:first-child'),
  ).toHaveText(['저작 오류', '설정', '지원 차이']);
  await expect(section.locator('pre')).toContainText('<button type="button" aria-pressed="false">');
  await expect(
    table(page, 'P-01 제보 초안 (가상. 보내지 않음)').locator('tbody tr td:first-child'),
  ).toHaveText([
    '요약',
    '버전 · 환경',
    '재현 단계',
    '기대한 결과와 근거',
    '실제 결과',
    '재현율',
    '비교 결과',
    '영향',
    '우회',
    '중복 확인',
    '첨부',
  ]);
  // 제보를 보내는 양식이나 외부 제보 링크가 본문에 없다.
  await expect(section.locator('form, button, input, textarea, a:not([data-plain])')).toHaveCount(
    0,
  );
});

test('21.6: the final task gives material, a blank form, a filled example that limits its claim, and a counterexample with a solution', async ({
  page,
}) => {
  await page.goto(url('retest-and-platform-reports'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  await expect(section.getByRole('heading', { level: 2 })).toContainText(
    '최종 과업: 다른 검토자가 같은 조건으로 재검증할 수 있는 감사 보고서 작성',
  );
  for (const title of ['주어진 자료', '빈 양식', '채운 예', '근거가 부족한 반례', '풀이']) {
    await expect(
      section.getByRole('heading', { level: 3, name: title, exact: true }),
    ).toBeVisible();
  }
  await expect(
    table(page, '최소 자료 (가상. 이 표만으로 과업을 풀 수 있음)').locator('tbody tr'),
  ).toHaveCount(8);
  const blank = section.locator('pre').nth(0);
  for (const item of ['표본 ID와 고른 이유', '문서별 판정', '잔여 위험 · 재검토 조건']) {
    await expect(blank).toContainText(`| ${item} | |`);
  }
  const summary = '채운 예: 요약';
  await expect(rowOf(page, summary, '한계').locator('td').nth(1)).toContainText(
    '제품 전체의 적합성은 말하지 않음',
  );
  await expect(rowOf(page, summary, '표본 ID와 고른 이유').locator('td').nth(1)).toContainText(
    '고유 뷰 30개 중 14개',
  );
  const finding = '채운 예: 발견 F-01';
  await expect(table(page, finding).locator('tbody tr')).toHaveCount(11);
  await expect(rowOf(page, finding, '문서별 판정').locator('td').nth(1)).toContainText(
    'KWCAG 2.2: 미확인',
  );
  await expect(section.locator('pre').nth(1)).toContainText('WCAG 2.2 AA에 적합합니다');
  await expect(
    table(page, '반례의 세 문장에서 빠진 것과 다음 조치').locator('tbody tr'),
  ).toHaveCount(3);
});

test('21.6: in English the final task and the platform draft are reachable at 320 CSS pixels', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('retest-and-platform-reports'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  const solution = section.getByRole('heading', { level: 3, name: 'Solution', exact: true });
  await solution.scrollIntoViewIfNeeded();
  await expect(solution).toBeVisible();
  await expect(section.locator('pre').nth(1)).toContainText(
    'This service conforms to WCAG 2.2 AA.',
  );
  await expect(
    table(page, 'P-01 report draft (fictional; not sent)').locator('tbody tr'),
  ).toHaveCount(11);
  await expect(
    table(page, 'F-01 retest state table: before and after under the same conditions').locator(
      'tbody tr td:nth-child(5)',
    ),
  ).toHaveText(Array(4).fill('Not run'));
});
