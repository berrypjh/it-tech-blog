import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 20장 다섯 페이지(20.1~20.5) 검사. 20.5는 21.1로 이어진다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 이 검사는 DOM의 이름 · 상태 · 초점만 본다. 대비 · 가림 · 강제 색 · 보조기술의 결과는 증명하지 않는다.
 */
type Entry = {
  id: string;
  practices: number;
  ko: { label: string; h1: string };
  en: { label: string; h1: string };
};

const pages: Entry[] = [
  {
    id: 'accessibility-contracts',
    practices: 0,
    ko: {
      label: '20.1 접근성 계약 정의',
      h1: '의미 · 이름 · 상태 · 키보드 · 포커스 · 알림 계약 정의하기',
    },
    en: {
      label: '20.1 Defining accessibility contracts',
      h1: 'Defining contracts for meaning, name, state, keyboard, focus, and notifications',
    },
  },
  {
    id: 'accessible-tokens',
    practices: 0,
    ko: {
      label: '20.2 접근성 토큰 설계',
      h1: '색 · 타이포그래피 · 포커스 · 모션 · 목표 크기 토큰 설계하기',
    },
    en: {
      label: '20.2 Designing accessible tokens',
      h1: 'Designing tokens for color, typography, focus, motion, and target size',
    },
  },
  {
    id: 'component-api-defaults',
    practices: 1,
    ko: {
      label: '20.3 컴포넌트 API와 기본값',
      h1: '접근 가능한 기본값과 잘못된 조합을 줄이는 컴포넌트 API',
    },
    en: {
      label: '20.3 Component APIs and defaults',
      h1: 'Component APIs with accessible defaults that reduce wrong combinations',
    },
  },
  {
    id: 'external-components',
    practices: 0,
    ko: {
      label: '20.4 외부 컴포넌트 평가',
      h1: 'Headless 라이브러리 · 외부 컴포넌트의 지원 범위 평가하기',
    },
    en: {
      label: '20.4 Evaluating external components',
      h1: 'Evaluating the support scope of headless libraries and external components',
    },
  },
  {
    id: 'ownership-and-regression',
    practices: 0,
    ko: {
      label: '20.5 책임과 변경 회귀',
      h1: '디자인 · 콘텐츠 · 개발의 책임과 변경 · 배포 · 소비 서비스 회귀 연결하기',
    },
    en: {
      label: '20.5 Ownership and change regression',
      h1: 'Connecting design, content, and development responsibilities to change, release, and consumer regression',
    },
  },
];

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const exercise = { ko: '실습', en: 'Exercise' };
/** 20.5 다음 페이지. 21장의 나머지는 chapter-21.spec.ts가 본다. */
const after = {
  id: 'report-reproduction',
  ko: {
    label: '21.1 제보를 최소 재현으로',
    h1: '사용자 제보를 최소 재현과 기대 · 실제 동작으로 바꾸기',
  },
  en: {
    label: '21.1 From report to reproduction',
    h1: 'Turning a user report into a minimal reproduction with expected and actual behavior',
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

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 20.1 to 20.5 next links have the right name, href, and destination, and 20.5 leads to 21.1`, async ({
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

  test(`${locale}: the menu lists five chapter 20 pages and links to 21.1, and each title, eyebrow, and exercise count matches`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const eyebrow = {
      ko: (n: number) => `20장 · ${n} / 5`,
      en: (n: number) => `Chapter 20 · ${n} of 5`,
    };
    for (const [i, entry] of pages.entries()) {
      await page.goto(url(entry.id));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(main(page).getByText(eyebrow[locale](i + 1), { exact: true })).toBeVisible();
      const nav = page.getByRole('navigation', { name: menu[locale] });
      await expect(nav.getByRole('link', { name: /^20\./ })).toHaveCount(pages.length);
      await expect(nav.getByRole('link', { name: /^19\./ })).toHaveCount(6);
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

test('20.1: the contract is static tables with six rows, and it links to the 12.1 and 19.3 exercises', async ({
  page,
}) => {
  await page.goto(url('accessibility-contracts'));
  const section = page.locator('section[aria-labelledby="contract-row"]');
  const table = section.getByRole('table', { name: 'S17 알림 음소거 토글의 계약' });
  await expect(table.getByRole('columnheader')).toHaveText([
    '항목',
    '누가 · 언제',
    '입력',
    '바뀌는 것',
    '초점과 안내',
    '검증',
  ]);
  await expect(table.locator('tbody tr')).toHaveCount(6);
  await expect(
    section.locator('a[href="/accessibility/selection-controls#settings-practice"]'),
  ).toHaveCount(1);
  await expect(
    section.locator('a[href="/accessibility/behavior-tests#path-practice"]'),
  ).toHaveCount(1);
  // 이 페이지에는 조작할 토글도 입력 칸도 없다.
  await expect(main(page).locator('[aria-pressed], textarea, input, select')).toHaveCount(0);
});

test('20.2: the sample follows the theme setting, and the result column is left for the reader', async ({
  page,
}) => {
  await page.goto(url('accessible-tokens'));
  const sample = main(page).getByRole('group', { name: '설정을 따르는 예시 (가상의 회차)' });
  const button = sample.getByRole('button', { name: 'S17 알림 음소거 (예시 버튼)' });
  await expect(button).toBeVisible();
  // 예시 버튼은 상태를 갖지 않는다.
  await expect(sample.locator('[aria-pressed]')).toHaveCount(0);
  // 포커스 표시의 모양 · 대비 · 가림은 이 검사가 보지 않는다. 사람이 두 테마에서 확인한다.

  const table = main(page).getByRole('table', { name: '실제 조합에서 확인할 것' });
  await expect(table.locator('tbody tr')).toHaveCount(7);
  await expect(table.locator('tbody tr td:last-child')).toHaveText(Array(7).fill('(직접 적기)'));

  const criteria = main(page).getByRole('table', { name: 'WCAG 2.2 기준의 범위와 등급' });
  const level = (name: string) =>
    criteria.locator('tbody tr').filter({ hasText: name }).locator('td, th').nth(1);
  await expect(level('2.5.8')).toHaveText('AA');
  await expect(level('2.5.5')).toHaveText('AAA');
  await expect(level('2.4.11')).toHaveText('AA');
  await expect(level('2.4.13')).toHaveText('AAA');
  await expect(level('2.3.3')).toHaveText('AAA');
});

const S17 = 'S17 알림 음소거';
const S18 = 'S18 알림 음소거';

const toggle = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const practice = (page: Page) => page.locator('section[aria-labelledby="api-practice"]');
const requests = (page: Page) => main(page).locator('#mute-requests code');

/** 토글의 눌림 상태와, aria-describedby가 가리키는 설명의 글자를 함께 본다. */
const expectRow = async (button: Locator, pressed: 'true' | 'false', description: string) => {
  await expect(button).toHaveAttribute('aria-pressed', pressed);
  await expect(button).toHaveAccessibleDescription(description);
};

test('20.3: both contexts start not muted with stable names that contain the visible text', async ({
  page,
}) => {
  await page.goto(url('component-api-defaults'));
  await expect(main(page).locator('button[aria-pressed]')).toHaveCount(3);
  const all = toggle(page, '알림 음소거');
  await expect(all).toHaveText('알림 음소거');
  await expectRow(all, 'false', '음소거 해제');
  for (const name of [S17, S18]) {
    await expect(toggle(page, name)).toHaveText(name);
    await expect(toggle(page, name)).toHaveJSProperty('type', 'button');
    await expectRow(toggle(page, name), 'false', '음소거 해제');
  }
  await expect(requests(page)).toHaveText('0');
  await expect(practice(page).getByRole('status')).toHaveCount(1);
  await expect(practice(page).getByRole('status')).toHaveText('');

  // 단일 설정은 저장 없이 바로 바뀌고, 목록을 건드리지 않는다.
  await all.click();
  await expectRow(all, 'true', '음소거 적용');
  await expect(all).toHaveAccessibleName('알림 음소거');
  await expectRow(toggle(page, S17), 'false', '음소거 해제');
  await expect(requests(page)).toHaveText('0');
});

test('20.3: S17 waits, blocks a duplicate, fails, retries, and succeeds while S18 never changes', async ({
  page,
  browserName,
}) => {
  await page.goto(url('component-api-defaults'));
  const tab = tabKey(browserName);
  const s17 = toggle(page, S17);
  const s18 = toggle(page, S18);
  const status = practice(page).getByRole('status');
  const s18Unchanged = async () => {
    await expect(s18).toHaveAccessibleName(S18);
    await expectRow(s18, 'false', '음소거 해제');
    await expect(s18).not.toHaveAttribute('aria-disabled', 'true');
  };

  // Enter로 요청. 확정 상태는 그대로이고 초점은 토글에 남는다.
  await s17.focus();
  await page.keyboard.press('Enter');
  await expectRow(s17, 'false', '저장 중입니다. 확정된 상태는 음소거 해제입니다.');
  await expect(s17).toHaveAttribute('aria-disabled', 'true');
  await expect(s17).toBeFocused();
  await expect(requests(page)).toHaveText('1');
  await s18Unchanged();

  // 대기 중의 Enter · Space · 클릭은 요청을 늘리지 않는다.
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  // Playwright의 click은 aria-disabled 요소가 쓸 수 있게 되기를 기다린다. 포인터 누름은 click 이벤트로 직접 일으킨다.
  await s17.dispatchEvent('click');
  await expect(requests(page)).toHaveText('1');
  await expect(s17).toHaveAttribute('aria-pressed', 'false');

  // 대기 중에도 Tab으로 다음 항목에 가고 Shift+Tab으로 돌아온다.
  await page.keyboard.press(tab);
  await expect(s18).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(s17).toBeFocused();

  // 사용자가 응답 버튼으로 가서 실패를 고른다. 버튼이 사라지므로 초점은 S17 토글로 온다.
  const fail = main(page).getByRole('button', { name: 'S17 요청에 실패로 응답' });
  await fail.focus();
  await page.keyboard.press('Enter');
  await expect(fail).toHaveCount(0);
  await expect(s17).toBeFocused();
  await expectRow(s17, 'false', '저장하지 못했습니다. 음소거 해제 그대로입니다.');
  await expect(s17).not.toHaveAttribute('aria-disabled', 'true');
  await expect(status).toHaveText('S17 저장에 실패했습니다.');
  await expect(requests(page)).toHaveText('1');
  await s18Unchanged();
  await expect(main(page).getByRole('button', { name: /S18 저장 다시 시도/ })).toHaveCount(0);

  // 재시도는 Space로. 요청이 하나 늘고 초점은 S17 토글로 온다.
  const retry = main(page).getByRole('button', { name: 'S17 저장 다시 시도' });
  await retry.focus();
  await page.keyboard.press('Space');
  await expect(retry).toHaveCount(0);
  await expect(s17).toBeFocused();
  await expectRow(s17, 'false', '저장 중입니다. 확정된 상태는 음소거 해제입니다.');
  await expect(requests(page)).toHaveText('2');
  await expect(status).toHaveText('');

  // 성공하면 S17만 확정 상태가 바뀐다.
  await main(page).getByRole('button', { name: 'S17 요청에 성공으로 응답' }).click();
  await expectRow(s17, 'true', '음소거 적용');
  await expect(s17).toHaveAccessibleName(S17);
  await expect(s17).not.toHaveAttribute('aria-disabled', 'true');
  await expect(status).toHaveText('S17 저장을 마쳤습니다. 음소거 적용.');
  await expect(requests(page)).toHaveText('2');
  await s18Unchanged();
  await expect(main(page).getByText('대기 중인 요청이 없습니다.')).toBeVisible();
});

test('20.3: a response does not take focus from another row, state follows the id after a swap, and reset restores the start', async ({
  page,
}) => {
  await page.goto(url('component-api-defaults'));
  const s17 = toggle(page, S17);
  const s18 = toggle(page, S18);
  const swap = main(page).getByRole('button', { name: '두 회차의 순서 바꾸기' });

  // S17을 대기시킨 뒤 순서를 바꾼다. 대기는 S17을 따라간다.
  await s17.click();
  await swap.click();
  const order = main(page).locator('button[aria-pressed][id^="mute-S"]');
  await expect(order).toHaveText([S18, S17]);
  await expect(s17).toHaveAttribute('aria-disabled', 'true');
  await expectRow(s18, 'false', '음소거 해제');

  // 사용자가 S18을 조작하는 동안 S17의 응답이 온 경우. 응답 버튼에 초점을 주지 않고 눌림만 일으킨다. 초점은 S18에 남는다.
  await s18.focus();
  await page.keyboard.press('Space');
  await expectRow(s18, 'false', '저장 중입니다. 확정된 상태는 음소거 해제입니다.');
  await main(page).getByRole('button', { name: 'S17 요청에 성공으로 응답' }).dispatchEvent('click');
  await expect(s18).toBeFocused();
  await expectRow(s17, 'true', '음소거 적용');
  await expect(order).toHaveText([S18, S17]);

  // S18의 요청은 S17의 응답과 무관하게 대기 중이다. 실패하면 그 오류는 S18에만 이어진다.
  await expect(s18).toHaveAttribute('aria-disabled', 'true');
  await main(page).getByRole('button', { name: 'S18 요청에 실패로 응답' }).click();
  await expectRow(s18, 'false', '저장하지 못했습니다. 음소거 해제 그대로입니다.');
  await expectRow(s17, 'true', '음소거 적용');

  await main(page).getByRole('button', { name: '처음 상태로' }).click();
  await expect(order).toHaveText([S17, S18]);
  await expectRow(s17, 'false', '음소거 해제');
  await expectRow(s18, 'false', '음소거 해제');
  await expect(requests(page)).toHaveText('0');
  await expect(practice(page).getByRole('status')).toHaveText('');
  await expect(main(page).getByRole('button', { name: /다시 시도/ })).toHaveCount(0);
});

test('20.3: the exercise sends no request and writes no storage, and the solution opens from a summary', async ({
  page,
}) => {
  await page.goto(url('component-api-defaults'));
  const stored = () =>
    page.evaluate('JSON.stringify([{ ...localStorage }, { ...sessionStorage }])');
  const before = await stored();
  const sent: string[] = [];
  page.on('request', (request) => sent.push(request.url()));

  await toggle(page, S17).click();
  await main(page).getByRole('button', { name: 'S17 요청에 실패로 응답' }).click();
  await main(page).getByRole('button', { name: 'S17 저장 다시 시도' }).click();
  await main(page).getByRole('button', { name: 'S17 요청에 성공으로 응답' }).click();
  await expect(toggle(page, S17)).toHaveAttribute('aria-pressed', 'true');

  expect(sent).toEqual([]);
  expect(await stored()).toBe(before);

  const section = page.locator('section[aria-labelledby="api-practice"]');
  const solution = section.locator('details');
  await expect(solution).toHaveCount(1);
  await expect(solution).not.toHaveAttribute('open', '');
  await solution.locator('summary').click();
  await expect(solution).toHaveAttribute('open', '');
  await expect(solution.getByText(/요청 수는 1에 머뭅니다/)).toBeVisible();
});

test('20.3: in English the names stay stable and long labels do not overflow at 320 CSS pixels', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('component-api-defaults'));
  const s17 = toggle(page, 'Mute S17 notifications');
  const s18 = toggle(page, 'Mute S18 notifications');
  await expectRow(s17, 'false', 'not muted');
  await s17.click();
  await expectRow(s17, 'false', 'Saving. The confirmed state is not muted.');
  await main(page)
    .getByRole('button', { name: 'Respond to the S17 request with a failure' })
    .click();
  await expectRow(s17, 'false', 'Could not save. It stays not muted.');
  await expect(main(page).getByRole('button', { name: 'Retry saving S17' })).toBeVisible();
  await expectRow(s18, 'false', 'not muted');
  await expect(s17).toHaveAccessibleName('Mute S17 notifications');
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});

test('20.4: the evaluation keeps an unknown column, and links to the 13.3, 16.4, and 18.1 methods', async ({
  page,
}) => {
  await page.goto(url('external-components'));
  const section = page.locator('section[aria-labelledby="popover-audit"]');
  const table = section.getByRole('table');
  await expect(table.getByRole('columnheader')).toHaveText([
    '과업 · 조건',
    '소비 코드에서 읽은 것',
    'API 조회 · 기존 검사가 알려 준 것',
    '미확인',
  ]);
  await expect(table.locator('tbody tr')).toHaveCount(12);
  for (const id of ['modal-dialog', 'portal-overlays', 'support-matrix']) {
    await expect(section.locator(`a[href="/accessibility/${id}"]`)).toHaveCount(1);
  }
  // 최소 재현의 실제 칸은 채워져 있지 않다.
  await expect(page.locator('section[aria-labelledby="adopt-hold-replace"] pre')).toContainText(
    '실제: (직접 실행해 적는다. 실행 전에는 미확인)',
  );
  await expect(main(page).locator('[aria-pressed], textarea, input, select')).toHaveCount(0);
});

test('20.5: the final task reaches a blank contract and a fixed solution that covers both consumer screens', async ({
  page,
}) => {
  await page.goto(url('ownership-and-regression'));
  const task = page.locator('section[aria-labelledby="final-task"]');
  await expect(task.getByRole('heading', { level: 2 })).toHaveText(
    '최종 과업: S17 음소거 계약을 두 소비 화면에 적용하고 변경 판정하기',
  );
  await expect(
    task.locator('a[href="/accessibility/component-api-defaults#api-practice"]'),
  ).toHaveCount(1);

  // 빈 계약서는 항목만 있고 내용 칸이 비어 있다.
  const blank = task.locator('pre').first();
  await expect(blank).toContainText('| 과업 · 사용 문맥 | |');
  await expect(blank).toContainText('| 변경 제안과 판정 | |');

  await expect(task.getByRole('heading', { level: 3, name: '풀이: 채운 계약서' })).toBeVisible();
  const contract = task.getByRole('table', { name: 'S17 음소거 계약서 (예시 풀이)' });
  await expect(contract.locator('tbody tr')).toHaveCount(9);

  const impact = task.getByRole('table', {
    name: '“회차명을 없애고 아이콘만 남긴다”의 영향표',
  });
  const rows = impact.locator('tbody tr');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText('개인 설정 (토글 하나)');
  await expect(rows.nth(0)).toContainText('조건부 가능');
  await expect(rows.nth(1)).toContainText('회차 목록 (S17 · S18)');
  await expect(rows.nth(1)).toContainText('그대로는 불가');

  // 보완안의 확인은 실행한 적이 없다.
  const remedy = task.getByRole('table', { name: '목록 화면의 보완안과 확인할 것' });
  await expect(remedy.locator('tbody tr td:last-child')).toHaveText(Array(4).fill('미실행'));

  // 점수 입력이나 조작할 토글은 없다.
  await expect(main(page).locator('[aria-pressed], textarea, input, select')).toHaveCount(0);
});

test('20.5: in English the final task reaches the same two consumer screens', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('ownership-and-regression'));
  const task = page.locator('section[aria-labelledby="final-task"]');
  await expect(task.getByRole('heading', { level: 2 })).toHaveText(
    'Final task: apply the S17 mute contract to two consumer screens and judge a change',
  );
  const rows = task
    .getByRole('table', {
      name: 'Impact table for “remove the session name and leave only the icon”',
    })
    .locator('tbody tr');
  await expect(rows.nth(0)).toContainText('Personal setting (one toggle)');
  await expect(rows.nth(1)).toContainText('Not possible as is');
});
