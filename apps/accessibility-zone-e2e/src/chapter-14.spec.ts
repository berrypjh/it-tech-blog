import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 14장 여덟 페이지(14.1~14.8) 검사. 14.8은 15.1로 이어지고, 15장 자체는 chapter-15.spec.ts가 본다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 한글은 fill과 키 입력으로 넣는다. 실제 한글 입력기의 조합은 이 검사가 증명하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'choosing-list-inputs',
    ko: {
      label: '14.1 Select · Listbox · Combobox 고르기',
      h1: '네이티브 Select · Listbox · Combobox의 선택 기준',
    },
    en: {
      label: '14.1 Choosing select, listbox, combobox',
      h1: 'Criteria for choosing among native select, listbox, and combobox',
    },
  },
  {
    id: 'listbox-selection',
    ko: {
      label: '14.2 Listbox의 선택과 초점',
      h1: 'Listbox의 단일 · 다중 선택과 포커스 분리하기',
    },
    en: {
      label: '14.2 Listbox selection and focus',
      h1: 'Separating single and multiple selection from focus in a listbox',
    },
  },
  {
    id: 'combobox-autocomplete',
    ko: {
      label: '14.3 Combobox와 Autocomplete',
      h1: 'Combobox · Autocomplete의 입력 · 후보 · 선택 · 닫기 구현하기',
    },
    en: {
      label: '14.3 Combobox and autocomplete',
      h1: 'Implementing input, suggestions, selection, and closing for a combobox with autocomplete',
    },
  },
  {
    id: 'table-grid-treegrid',
    ko: {
      label: '14.4 Table · Grid · Treegrid 고르기',
      h1: 'Table · Grid · Treegrid를 사용자 작업에 맞게 선택하기',
    },
    en: {
      label: '14.4 Choosing table, grid, treegrid',
      h1: 'Choosing table, grid, or treegrid to fit the user’s task',
    },
  },
  {
    id: 'grid-interaction',
    ko: {
      label: '14.5 Grid의 이동 · 편집 · 정렬',
      h1: 'Grid의 셀 이동 · 편집 · 정렬 · 선택 구현하기',
    },
    en: {
      label: '14.5 Grid movement, editing, sorting',
      h1: 'Implementing cell movement, editing, sorting, and selection in a grid',
    },
  },
  {
    id: 'tree-and-treegrid',
    ko: {
      label: '14.6 Tree와 Treegrid',
      h1: 'Tree · Treegrid의 계층 · 확장 · 선택 · 탐색 구현하기',
    },
    en: {
      label: '14.6 Tree and treegrid',
      h1: 'Implementing hierarchy, expansion, selection, and navigation in a tree and treegrid',
    },
  },
  {
    id: 'date-picker',
    ko: {
      label: '14.7 Date Picker',
      h1: 'Date Picker의 직접 입력 · 달력 이동 · 날짜 설명 연결하기',
    },
    en: {
      label: '14.7 Date picker',
      h1: 'Connecting direct entry, calendar movement, and date descriptions in a date picker',
    },
  },
  {
    id: 'virtualized-lists',
    ko: {
      label: '14.8 가상화 · 무한 스크롤 · Feed',
      h1: '가상화 · 무한 스크롤 · Feed에서 위치 · 개수 · 포커스 유지하기',
    },
    en: {
      label: '14.8 Virtualization, infinite scroll, feed',
      h1: 'Keeping position, count, and focus in virtualization, infinite scroll, and feeds',
    },
  },
];

/** 14.8의 다음 페이지. 15장의 첫 페이지다. */
const afterChapter: Entry = {
  id: 'mobile-test-scope',
  ko: {
    label: '15.1 반응형 · 모바일 웹 · 네이티브',
    h1: '반응형 웹 · 모바일 웹 · 네이티브 앱의 검증 범위 구분하기',
  },
  en: {
    label: '15.1 Responsive, mobile web, native',
    h1: 'Telling apart what responsive web, mobile web, and native app checks cover',
  },
};

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const escaped = (text: string) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

/** 설정과 같은 경로(쿠키)로 언어를 정한다. 서버는 이 쿠키로 locale을 읽는다. */
const useLocale = (page: Page, locale: 'ko' | 'en') =>
  page.context().addCookies([{ name: 'locale', value: locale, url: 'http://localhost:4001' }]);

/** 설정 패널에도 select가 있어, 조회는 본문으로 좁힌다. */
const main = (page: Page) => page.getByRole('main');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const observedValue = (page: Page, label: string) =>
  page.locator(`dt:text-is("${label}") + dd`).first();

/** 키보드로 누른다. WebKit은 클릭으로 버튼에 초점을 주지 않으므로 초점을 먼저 준다. */
const press = async (page: Page, target: Locator, key: string) => {
  await target.focus();
  await page.keyboard.press(key);
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 14.1 to 14.8 next links have the right name, href, and destination, and 14.8 continues to 15.1`, async ({
    page,
  }) => {
    test.slow();
    await useLocale(page, locale);
    const chain = [...pages, afterChapter];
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

  test(`${locale}: the menu lists the chapter 14 pages, marks the current one, and title and lang match`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    for (const entry of pages) {
      await page.goto(url(entry.id));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
      const nav = page.getByRole('navigation', { name: menu[locale] });
      await expect(nav.getByRole('link', { name: /^14\./ })).toHaveCount(pages.length);
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
    }
  });
}

for (const entry of pages) {
  test(`${entry.id}: ids are unique and every text field has a name`, async ({ page }) => {
    await page.goto(url(entry.id));

    // e2e tsconfig에는 DOM 타입이 없어 문자열 식으로 평가한다.
    const duplicates = await page.evaluate(
      "[...document.querySelectorAll('[id]')].map((el) => el.id).filter((id, i, all) => all.indexOf(id) !== i)",
    );
    expect(duplicates).toEqual([]);

    for (const role of ['textbox', 'combobox', 'listbox'] as const) {
      for (const control of await main(page).getByRole(role).all()) {
        await expect(control).toHaveAccessibleName(/\S/);
      }
    }
  });

  test(`${entry.id}: every TOC link points to one existing section`, async ({ page }) => {
    await page.goto(url(entry.id));
    const hrefs = (await page
      .locator('nav[aria-labelledby="toc-heading"] a')
      .evaluateAll("(links) => links.map((a) => a.getAttribute('href'))")) as string[];
    expect(hrefs.length).toBeGreaterThan(2);
    for (const href of hrefs) {
      await expect(page.locator(href)).toHaveCount(1);
    }
  });

  for (const locale of ['ko', 'en'] as const) {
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

  test(`${entry.id}: Tab reaches the last control in main without a trap`, async ({
    page,
    browserName,
  }) => {
    await page.goto(url(entry.id));
    // 마지막 컨트롤이 초점을 받으면 표시를 남긴다.
    const total = (await page.evaluate(
      "(() => { const all = [...document.querySelectorAll('main a[href], main button, main input, main select, main textarea, main summary, main [tabindex]:not([tabindex=\\\"-1\\\"])')].filter((el) => !el.closest('[inert]') && el.getClientRects().length); const last = all.at(-1); last.addEventListener('focus', () => { window.__reachedLast = true; }); all[0].focus(); return all.length; })()",
    )) as number;
    for (let i = 0; i < total * 2 + 20; i += 1) await page.keyboard.press(tabKey(browserName));
    expect(await page.evaluate('window.__reachedLast === true')).toBe(true);
  });
}

test('settings chosen on 14.1 stay on 14.3 and the combobox still works', async ({ page }) => {
  await page.goto(url('choosing-list-inputs'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '라이트', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.getByRole('combobox', { name: '폰트' }).selectOption('serif');
  await page.getByRole('button', { name: '줄이기', exact: true }).click();

  await page.goto(url('combobox-autocomplete'));
  const html = page.locator('html');
  await expect(html).toHaveClass(/light/);
  await expect(html).toHaveAttribute('data-font-size', 'lg');
  await expect(html).toHaveAttribute('data-font', 'serif');
  await expect(html).toHaveAttribute('data-motion', 'reduce');

  const field = main(page).getByRole('combobox', { name: '행사 도시', exact: true });
  await field.fill('부');
  await press(page, button(page, '#1 “부” 성공 응답'), 'Enter');
  await expect(main(page).getByRole('listbox', { name: '도시 후보' })).toBeVisible();
});

test('14.1 the venue is a labelled native select with no added key handling', async ({ page }) => {
  await page.goto(url('choosing-list-inputs'));
  const select = main(page).getByRole('combobox', { name: '행사장', exact: true });

  expect(await select.evaluate('(el) => el.tagName')).toBe('SELECT');
  await expect(select.locator('option')).toHaveCount(6);
  await expect(main(page).getByText('아직 고르지 않았습니다.', { exact: true })).toBeVisible();
  await select.selectOption({ label: '세미나실' });
  await expect(main(page).getByText('고른 행사장: 세미나실', { exact: true })).toBeVisible();
  await expect(observedValue(page, '페이지가 추가한 키 처리')).toHaveText('없음');

  const table = main(page).getByRole('table', {
    name: '행사장 고르기의 세 요구와 선택 (교육 예시)',
  });
  await expect(table.getByRole('row')).toHaveCount(4);
});

/** 14.2의 다중 선택 목록(교육 예시). */
const venues = (page: Page) =>
  main(page).getByRole('listbox', { name: '행사장 (여러 곳 선택)', exact: true });
const venue = (page: Page, name: string) => venues(page).getByRole('option', { name, exact: true });
const filter = (page: Page) =>
  main(page).getByRole('textbox', { name: '행사장 이름으로 거르기', exact: true });

test('14.2 arrows move without selecting, Space toggles each option, and the ends do not wrap', async ({
  page,
  browserName,
}) => {
  await page.goto(url('listbox-selection'));
  const tab = tabKey(browserName);

  await expect(venues(page)).toHaveAttribute('aria-multiselectable', 'true');
  await expect(venues(page).getByRole('option')).toHaveCount(7);
  await expect(venues(page).locator('[aria-selected="false"]')).toHaveCount(7);

  await filter(page).focus();
  await page.keyboard.press(tab);
  await expect(venue(page, 'A홀')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(venue(page, 'C홀')).toBeFocused();
  await expect(venues(page).locator('[aria-selected="true"]')).toHaveCount(0);

  await page.keyboard.press('Space');
  await expect(venue(page, 'C홀')).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(venue(page, '온라인')).toBeFocused();
  await expect(venue(page, '온라인')).toHaveAttribute('aria-selected', 'false');
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await expect(venue(page, '온라인')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(venue(page, 'A홀')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(venue(page, 'A홀')).toBeFocused();
  await expect(venues(page).locator('[aria-selected="true"]')).toHaveCount(2);
  await expect(venues(page).locator('[aria-selected="false"]')).toHaveCount(5);
  await expect(main(page).getByText('선택한 행사장: C홀, 온라인', { exact: true })).toBeVisible();

  // 글자 키는 그 글자로 시작하는 항목으로 옮기기만 한다.
  await page.keyboard.press('b');
  await expect(venue(page, 'B홀')).toBeFocused();
  await expect(venue(page, 'B홀')).toHaveAttribute('aria-selected', 'false');

  // 나갔다 들어오면 첫 선택 항목에서 시작하고, Tab은 목록에 한 번만 멈춘다.
  await page.keyboard.press(tab);
  await expect(button(page, '선택한 행사장 삭제')).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(venue(page, 'C홀')).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(filter(page)).toBeFocused();

  // 다시 Space를 누르면 그 항목만 꺼진다.
  await press(page, venue(page, 'C홀'), 'Space');
  await expect(venue(page, 'C홀')).toHaveAttribute('aria-selected', 'false');
  await expect(venue(page, '온라인')).toHaveAttribute('aria-selected', 'true');
});

test('14.2 a press toggles one option, a filter keeps hidden selections, and removal releases them', async ({
  page,
}) => {
  await page.goto(url('listbox-selection'));

  await venue(page, 'B홀').click();
  await venue(page, '온라인').click();
  await venue(page, '대강당').click();
  await venue(page, '대강당').click();
  await expect(venues(page).locator('[aria-selected="true"]')).toHaveCount(2);

  await filter(page).fill('홀');
  await expect(venues(page).getByRole('option')).toHaveCount(3);
  await expect(main(page).getByText('선택한 행사장: B홀, 온라인', { exact: true })).toBeVisible();
  await expect(observedValue(page, '걸러져 보이지 않는 선택')).toHaveText('온라인');
  await expect(venue(page, 'B홀')).toHaveAttribute('tabindex', '0');

  // 하나만 남으면 화살표는 그 항목에 머문다.
  await filter(page).fill('세미나');
  await expect(venues(page).getByRole('option')).toHaveCount(1);
  await press(page, venue(page, '세미나실'), 'ArrowDown');
  await expect(venue(page, '세미나실')).toBeFocused();

  // 맞는 항목이 없으면 빈 listbox나 가짜 option을 두지 않는다.
  await filter(page).fill('zzz');
  await expect(venues(page)).toHaveCount(0);
  await expect(main(page).getByRole('option')).toHaveCount(0);
  await expect(main(page).getByText('맞는 행사장이 없습니다.', { exact: true })).toBeVisible();

  await filter(page).fill('');
  await expect(venues(page).locator('[aria-selected="true"]')).toHaveCount(2);

  const remove = button(page, '선택한 행사장 삭제');
  await press(page, remove, 'Enter');
  await expect(remove).toBeFocused();
  await expect(venues(page).getByRole('option')).toHaveCount(5);
  await expect(venue(page, 'B홀')).toHaveCount(0);
  await expect(main(page).getByText('선택한 행사장: 없음', { exact: true })).toBeVisible();
  await expect(venues(page).locator('[aria-selected="true"]')).toHaveCount(0);

  await button(page, '처음 상태로').click();
  await expect(venues(page).getByRole('option')).toHaveCount(7);
});

/** 14.3의 combobox와 가상 서버(교육 예시). */
const city = (page: Page) => main(page).getByRole('combobox', { name: '행사 도시', exact: true });
const popup = (page: Page) => main(page).getByRole('listbox', { name: '도시 후보', exact: true });
const suggestion = (page: Page, name: string) =>
  popup(page).getByRole('option', { name, exact: true });
const committed = (page: Page) => main(page).getByText(/^확정한 도시: /);
const status = (page: Page) => main(page).getByRole('status');

/** 가리키는 후보가 name이고, 그 ID가 입력 칸의 aria-activedescendant와 같다. */
const expectActive = async (page: Page, name: string) => {
  const id = (await suggestion(page, name).getAttribute('id')) ?? '';
  expect(id).not.toBe('');
  await expect(city(page)).toHaveAttribute('aria-activedescendant', id);
  await expect(suggestion(page, name)).toHaveAttribute('aria-selected', 'true');
  await expect(popup(page).locator('[aria-selected="true"]')).toHaveCount(1);
};

const expectClosed = async (page: Page) => {
  await expect(popup(page)).toBeHidden();
  await expect(city(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(city(page)).not.toHaveAttribute('aria-activedescendant');
};

test('14.3 the combobox has its name, popup reference, and autocomplete type before any input', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  expect(await field.evaluate('(el) => el.tagName + ":" + el.type')).toBe('INPUT:text');
  await expect(field).toHaveValue('부산');
  await expect(field).toHaveAttribute('aria-autocomplete', 'list');
  await expect(field).toHaveAttribute('autocomplete', 'off');
  // 닫혀 있어도 aria-controls가 가리키는 목록 요소가 문서에 있다.
  await expect(field).toHaveAttribute(
    'aria-controls',
    String(await page.locator('main [role="listbox"]').getAttribute('id')),
  );
  await expectClosed(page);
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
});

test('14.3 B answers first and A late: the pointed suggestion stays, Escape keeps Busan, and only Enter commits Seoul', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  // 검색 A = “서”, 검색 B = “서울”.
  await field.fill('서');
  await field.pressSequentially('울');
  await expect(field).toHaveValue('서울');
  await expect(status(page)).toHaveText('“서울” 후보를 찾는 중');
  await expectClosed(page);

  await press(page, button(page, '#2 “서울” 성공 응답'), 'Enter');
  await expect(popup(page).getByRole('option')).toHaveCount(1);
  await expect(field).toHaveAttribute('aria-expanded', 'true');
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await expect(status(page)).toHaveText('“서울” 후보 1곳');

  await press(page, field, 'ArrowDown');
  await expect(field).toBeFocused();
  await expectActive(page, '서울');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');

  // A가 늦게 도착해도 후보 · 가리키는 ID · 확정값이 그대로다.
  const late = button(page, '#1 “서” 성공 응답');
  await press(page, late, 'Enter');
  await expect(late).toHaveAttribute('aria-disabled', 'true');
  await expect(popup(page).getByRole('option')).toHaveCount(1);
  await expectActive(page, '서울');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
  await expect(status(page)).toHaveText('“서울” 후보 1곳');
  await expect(observedValue(page, '무시한 응답')).toHaveText('1건');

  await press(page, field, 'Escape');
  await expectClosed(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('서울');
  await expect(status(page)).toHaveText('');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');

  // 다시 검색하고 명시적으로 확정할 때만 값이 바뀐다.
  await page.keyboard.press('ArrowDown');
  await press(page, button(page, '#3 “서울” 성공 응답'), 'Enter');
  await press(page, field, 'Enter');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
  await page.keyboard.press('ArrowDown');
  await expectActive(page, '서울');
  await page.keyboard.press('Enter');
  await expectClosed(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('서울');
  await expect(committed(page)).toHaveText('확정한 도시: 서울');
});

test('14.3 arrows stop at the ends, a replaced list clears the pointer, and Tab leaves without committing', async ({
  page,
  browserName,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  await field.fill('서');
  await press(page, button(page, '#1 “서” 성공 응답'), 'Enter');
  await expect(popup(page).getByRole('option')).toHaveCount(3);

  await press(page, field, 'ArrowUp');
  await expectActive(page, '서산');
  await page.keyboard.press('ArrowDown');
  await expectActive(page, '서산');
  for (let i = 0; i < 4; i += 1) await page.keyboard.press('ArrowUp');
  await expectActive(page, '서울');

  // 열린 뒤 목록이 바뀌면 가리키던 후보를 비운다.
  await field.pressSequentially('귀');
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await press(page, button(page, '#2 “서귀” 성공 응답'), 'Enter');
  await expect(popup(page).getByRole('option')).toHaveCount(1);
  await expect(field).not.toHaveAttribute('aria-activedescendant');

  await press(page, field, 'ArrowDown');
  await expectActive(page, '서귀포');
  await page.keyboard.press(tabKey(browserName));
  await expect(button(page, '처음 상태로')).toBeFocused();
  await expectClosed(page);
  await expect(field).toHaveValue('부산');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
});

test('14.3 pressing a suggestion commits it without losing focus from the field', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  await field.fill('부');
  await button(page, '#1 “부” 성공 응답').click();
  await expect(popup(page).getByRole('option')).toHaveCount(2);
  await expect(suggestion(page, '부산 (현재 값)')).toBeVisible();

  await suggestion(page, '부천').click();
  await expectClosed(page);
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('부천');
  await expect(committed(page)).toHaveText('확정한 도시: 부천');
});

test('14.3 failure, retry, no match, and a late success after Escape leave no option, popup, or notice behind', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  await field.fill('대');
  await press(page, button(page, '#1 “대” 실패 응답'), 'Enter');
  await expectClosed(page);
  await expect(main(page).getByRole('option')).toHaveCount(0);
  await expect(status(page)).toHaveText(
    '“대” 후보를 가져오지 못했습니다. 다시 검색할 수 있습니다.',
  );

  await press(page, button(page, '다시 검색'), 'Enter');
  await expect(field).toBeFocused();
  await expect(button(page, '다시 검색')).toHaveCount(0);
  await press(page, button(page, '#2 “대” 성공 응답'), 'Enter');
  await expect(popup(page).getByRole('option')).toHaveCount(2);

  await field.fill('가');
  await press(page, button(page, '#3 “가” 성공 응답'), 'Enter');
  await expectClosed(page);
  await expect(main(page).getByRole('option')).toHaveCount(0);
  await expect(status(page)).toHaveText('“가”에 맞는 도시가 없습니다.');

  // 검색 중에 Escape로 취소하면 늦은 성공이 목록을 다시 열지 못한다.
  await field.fill('울');
  await page.keyboard.press('Escape');
  await expect(status(page)).toHaveText('');
  await press(page, button(page, '#4 “울” 성공 응답'), 'Enter');
  await expectClosed(page);
  await expect(status(page)).toHaveText('');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');

  await button(page, '처음 상태로').click();
  await expect(field).toHaveValue('부산');
  await expect(main(page).getByText('받은 검색이 없습니다.', { exact: true })).toBeVisible();
});

test('14.3 the English page runs the same case on its own data', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('combobox-autocomplete'));
  const field = main(page).getByRole('combobox', { name: 'Event city', exact: true });
  const list = main(page).getByRole('listbox', { name: 'City suggestions', exact: true });
  const value = main(page).getByText(/^Committed city: /);

  await expect(field).toHaveValue('Busan');
  await field.fill('Se');
  await field.pressSequentially('oul');
  await press(page, button(page, '#4 “Seoul” success response'), 'Enter');
  await press(page, field, 'ArrowDown');
  await press(page, button(page, '#1 “Se” success response'), 'Enter');
  await expect(list.getByRole('option')).toHaveCount(1);
  await expect(value).toHaveText('Committed city: Busan');

  await press(page, field, 'Escape');
  await expect(list).toBeHidden();
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await expect(value).toHaveText('Committed city: Busan');

  await page.keyboard.press('ArrowDown');
  await press(page, button(page, '#5 “Seoul” success response'), 'Enter');
  await press(page, field, 'ArrowDown');
  await page.keyboard.press('Enter');
  await expect(value).toHaveText('Committed city: Seoul');
});

/** 격자 한 행의 좌석 칸. 행 머리글(th)을 빼고 세면 선택 · 행사장 · 좌석 · 삭제 순서다. */
const sessionRow = (grid: Locator, id: string) =>
  grid
    .locator('tbody tr')
    .filter({ has: grid.page().getByRole('rowheader', { name: id, exact: true }) });
const seatsCell = (grid: Locator, id: string) => sessionRow(grid, id).getByRole('gridcell').nth(2);
const rowHeader = (grid: Locator, id: string) =>
  grid.getByRole('rowheader', { name: id, exact: true });
const repeatKey = async (page: Page, key: string, times: number) => {
  for (let i = 0; i < times; i += 1) await page.keyboard.press(key);
};

test('14.4 the reading example is a native table with no grid role or tab stop', async ({
  page,
}) => {
  await page.goto(url('table-grid-treegrid'));
  const table = main(page).getByRole('table', { name: '3월 회차 일부 (교육 예시)' });
  await expect(table.locator('tbody tr')).toHaveCount(5);
  await expect(table.locator('[tabindex]')).toHaveCount(0);
  await expect(
    table.getByRole('row', { name: /S17/ }).getByRole('cell', { name: '12', exact: true }),
  ).toHaveCount(1);
  await expect(main(page).getByRole('grid')).toHaveCount(0);
  await expect(main(page).getByRole('treegrid')).toHaveCount(0);
});

test('14.5 the grid has one tab stop, arrows stop at the edges, and Home and End stay in the row', async ({
  page,
  browserName,
}) => {
  await page.goto(url('grid-interaction'));
  const grid = main(page).getByRole('grid', { name: '회차 편집 (교육 예시)' });
  const stop = grid.locator('[tabindex="0"]');
  await expect(stop).toHaveCount(1);
  await expect(grid).not.toHaveAttribute('aria-rowcount', /.*/);

  await stop.focus();
  await expect(grid.getByRole('button', { name: /^회차/ })).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(grid.getByRole('button', { name: /^회차/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(rowHeader(grid, 'S15')).toBeFocused();
  await repeatKey(page, 'ArrowDown', 5);
  await expect(rowHeader(grid, 'S19')).toBeFocused();

  await page.keyboard.press('End');
  await expect(grid.getByRole('button', { name: 'S19 삭제', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(grid.getByRole('button', { name: 'S19 삭제', exact: true })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(grid.getByRole('checkbox', { name: 'S19 선택', exact: true })).toBeFocused();
  await expect(stop).toHaveCount(1);
  await expect(observedValue(page, '활성 셀 (회차 ID · 열)')).toHaveText('S19 · 선택');
  // Tab 한 번에 격자를 떠나고, 돌아오면 떠난 칸으로 온다.
  await page.keyboard.press(tabKey(browserName));
  await expect(button(page, '처음 상태로')).toBeFocused();
  await page.keyboard.press(`Shift+${tabKey(browserName)}`);
  await expect(grid.getByRole('checkbox', { name: 'S19 선택', exact: true })).toBeFocused();
  // 활성 칸은 선택이 아니다.
  await expect(grid.locator('tr[aria-selected="true"]')).toHaveCount(0);
});

test('14.5 Enter and F2 edit, Escape reverts, an invalid value keeps the editor with a reason, and Enter commits', async ({
  page,
}) => {
  await page.goto(url('grid-interaction'));
  const grid = main(page).getByRole('grid', { name: '회차 편집 (교육 예시)' });
  const cell = seatsCell(grid, 'S17');
  const editor = grid.getByRole('textbox', { name: 'S17 좌석 수', exact: true });
  await expect(cell).toHaveText('12');

  await press(page, cell, 'Enter');
  await expect(editor).toBeFocused();
  await expect(editor).toHaveValue('12');
  await editor.fill('15');
  await page.keyboard.press('Escape');
  await expect(cell).toHaveText('12');
  await expect(cell).toBeFocused();

  await page.keyboard.press('F2');
  await editor.fill('0');
  await page.keyboard.press('Enter');
  await expect(grid.getByRole('alert')).toContainText('1부터 99까지');
  await expect(grid.getByRole('alert')).toContainText('“0”');
  await expect(editor).toHaveAttribute('aria-invalid', 'true');
  await expect(editor).toBeFocused();
  // 편집 중의 화살표는 편집기의 것이다.
  await page.keyboard.press('ArrowLeft');
  await expect(editor).toBeFocused();

  await editor.fill('15');
  await page.keyboard.press('Enter');
  await expect(cell).toHaveText('15');
  await expect(cell).toBeFocused();
  await expect(grid.getByRole('alert')).toHaveCount(0);
});

test('14.5 sorting marks one header and keeps selection by ID, and deleting hands focus to a neighbor or the reset button', async ({
  page,
}) => {
  await page.goto(url('grid-interaction'));
  const grid = main(page).getByRole('grid', { name: '회차 편집 (교육 예시)' });
  const sort = grid.getByRole('button', { name: /^좌석/ });
  const remove = (id: string) => grid.getByRole('button', { name: `${id} 삭제`, exact: true });

  await press(page, grid.getByRole('checkbox', { name: 'S17 선택', exact: true }), 'Space');
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-selected', 'true');

  // 좌석: S15 20, S16 34, S17 12, S18 38, S19 24
  await press(page, sort, 'Enter');
  await expect(grid.getByRole('rowheader')).toHaveText(['S17', 'S15', 'S19', 'S16', 'S18']);
  await expect(grid.locator('[aria-sort]')).toHaveCount(1);
  await expect(grid.getByRole('columnheader', { name: /^좌석/ })).toHaveAttribute(
    'aria-sort',
    'ascending',
  );
  await expect(sort).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(grid.getByRole('rowheader')).toHaveText(['S18', 'S16', 'S19', 'S15', 'S17']);
  await expect(grid.getByRole('columnheader', { name: /^좌석/ })).toHaveAttribute(
    'aria-sort',
    'descending',
  );
  // 정렬로 자리가 바뀌어도 선택은 같은 회차 ID의 행에 있다.
  await expect(grid.locator('tr[aria-selected="true"]')).toHaveCount(1);
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-selected', 'true');

  await press(page, remove('S17'), 'Enter');
  await expect(remove('S15')).toBeFocused();
  await expect(grid.locator('tr[aria-selected="true"]')).toHaveCount(0);
  await press(page, remove('S18'), 'Enter');
  await expect(remove('S16')).toBeFocused();
  await press(page, remove('S16'), 'Enter');
  await press(page, remove('S19'), 'Enter');
  await press(page, remove('S15'), 'Enter');
  await expect(main(page).getByText('회차가 없습니다.')).toBeVisible();
  await expect(button(page, '처음 상태로')).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(grid.getByRole('rowheader')).toHaveText(['S15', 'S16', 'S17', 'S18', 'S19']);
  await expect(seatsCell(grid, 'S17')).toHaveText('12');
});

test('14.6 tree keys expand, enter, select, and collapse; leaves have no expanded state; a deleted or hidden item leaves one tab stop', async ({
  page,
}) => {
  await page.goto(url('tree-and-treegrid'));
  const tree = main(page).getByRole('tree', { name: '지역별 회차 (교육 예시)' });
  const items = tree.getByRole('treeitem');
  const stop = tree.locator('[role="treeitem"][tabindex="0"]');
  const stopLabel = stop.locator(':scope > span');
  await expect(items).toHaveCount(3);
  await expect(stop).toHaveCount(1);

  await press(page, stop, 'ArrowRight');
  await expect(stop).toHaveAttribute('aria-expanded', 'true');
  await expect(items).toHaveCount(5);
  await page.keyboard.press('ArrowRight');
  await expect(stopLabel).toContainText('한강홀');
  await page.keyboard.press('ArrowRight');
  await expect(items).toHaveCount(9);
  await page.keyboard.press('ArrowRight');
  await expect(stopLabel).toContainText('S01');
  await expect(stop).toBeFocused();
  await expect(stop).not.toHaveAttribute('aria-expanded', /.*/);
  await expect(stop).toHaveAttribute('aria-selected', 'false');

  await page.keyboard.press('Enter');
  await expect(stop).toHaveAttribute('aria-selected', 'true');
  await expect(main(page).getByText('선택한 회차: S01', { exact: true })).toBeVisible();

  // 선택한 항목을 지우면 다음 형제가 Tab 정지를 이어받는다.
  await press(page, button(page, '선택한 회차 삭제'), 'Enter');
  await expect(items).toHaveCount(8);
  await expect(stopLabel).toContainText('S02');
  await expect(main(page).getByText('선택한 회차: 없음', { exact: true })).toBeVisible();

  await press(page, stop, 'Space');
  await page.keyboard.press('ArrowLeft');
  await expect(stopLabel).toContainText('한강홀');
  await page.keyboard.press('ArrowLeft');
  await expect(stop).toHaveAttribute('aria-expanded', 'false');
  await expect(items).toHaveCount(5);
  await expect(main(page).getByText('선택한 회차: S02 (접혀서 보이지 않음)')).toBeVisible();

  // 숨은 후손에 Tab 정지를 남기지 않는다.
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(stopLabel).toContainText('S02');
  await press(page, button(page, '모두 접기'), 'Enter');
  await expect(items).toHaveCount(3);
  await expect(stop).toHaveCount(1);
  await expect(stopLabel).toContainText('서울');
});

test('14.6 lazy children: failure and empty answers recover, and an answer after collapsing does not reopen the branch', async ({
  page,
}) => {
  await page.goto(url('tree-and-treegrid'));
  const tree = main(page).getByRole('tree', { name: '지역별 회차 (교육 예시)' });
  const items = tree.getByRole('treeitem');
  const stop = tree.locator('[role="treeitem"][tabindex="0"]');

  await press(page, stop, 'End');
  await expect(stop.locator(':scope > span')).toContainText('제주');
  await page.keyboard.press('ArrowRight');
  await expect(stop).toHaveAttribute('aria-busy', 'true');
  await expect(main(page).getByText('행사장을 불러오는 중')).toBeVisible();

  await press(page, button(page, '실패 응답'), 'Enter');
  await expect(
    main(page).getByText('행사장을 불러오지 못했습니다. 다시 펼치면 다시 시도합니다.'),
  ).toBeVisible();
  await expect(stop).toHaveAttribute('aria-expanded', 'false');
  await expect(stop).not.toHaveAttribute('aria-busy', /.*/);

  await press(page, stop, 'ArrowRight');
  await press(page, button(page, '빈 응답'), 'Enter');
  await expect(main(page).getByText('이 지역에는 등록된 행사장이 없습니다.')).toBeVisible();
  await expect(stop).not.toHaveAttribute('aria-expanded', /.*/);
  await expect(items).toHaveCount(3);

  await press(page, button(page, '처음 상태로'), 'Enter');
  await press(page, stop, 'End');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await expect(stop).toHaveAttribute('aria-expanded', 'false');
  await press(page, button(page, '성공 응답'), 'Enter');
  await expect(observedValue(page, '마지막 지역의 자식')).toHaveText('받음');
  await expect(stop).toHaveAttribute('aria-expanded', 'false');
  await expect(items).toHaveCount(3);
  await press(page, stop, 'ArrowRight');
  await expect(items).toHaveCount(5);
  await expect(button(page, '성공 응답')).toHaveAttribute('aria-disabled', 'true');
});

test('14.6 the treegrid moves by cell with arrows and only Enter on the first cell of a parent row expands', async ({
  page,
}) => {
  await page.goto(url('tree-and-treegrid'));
  const treegrid = main(page).getByRole('treegrid', { name: '지역별 회차와 좌석 (교육 예시)' });
  const stop = treegrid.locator('[tabindex="0"]');
  const rows = treegrid.locator('tbody tr');
  const focused = treegrid.locator('td:focus');
  await expect(stop).toHaveCount(1);
  await expect(rows).toHaveCount(2);

  await press(page, stop, 'ArrowRight');
  await expect(rows.first()).toHaveAttribute('aria-expanded', 'false');
  await expect(rows).toHaveCount(2);
  await page.keyboard.press('Home');
  await expect(focused).toContainText('서울');
  await page.keyboard.press('Enter');
  await expect(rows.first()).toHaveAttribute('aria-expanded', 'true');
  await expect(rows).toHaveCount(10);

  await page.keyboard.press('ArrowDown');
  await expect(focused).toHaveText('S01');
  const child = rows.nth(1);
  await expect(child).toHaveAttribute('aria-level', '2');
  await expect(child).toHaveAttribute('aria-posinset', '1');
  await expect(child).toHaveAttribute('aria-setsize', '8');
  await expect(child).not.toHaveAttribute('aria-expanded', /.*/);
  await page.keyboard.press('Enter');
  await expect(rows).toHaveCount(10);

  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(rows).toHaveCount(2);
  await expect(stop).toHaveCount(1);
});

test('14.7 typing alone commits a date, and a missing date, a wrong format, and an out-of-range date give different reasons without moving focus', async ({
  page,
}) => {
  await page.goto(url('date-picker'));
  const field = main(page).getByRole('textbox', { name: '행사 날짜', exact: true });
  const alert = main(page).getByRole('alert');

  await field.fill('2028-02-29');
  await field.blur();
  await expect(main(page).getByText(/^확정한 날짜: 2028-02-29 /)).toBeVisible();
  await expect(field).not.toHaveAttribute('aria-invalid', /.*/);
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await field.fill('2027-02-29');
  await field.blur();
  await expect(alert).toContainText('달력에 없는 날짜');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription(/형식: 연도-월-일.*달력에 없는 날짜/);
  await expect(main(page).getByText('확정한 날짜: 없음', { exact: true })).toBeVisible();

  // 오류가 보이는 동안에는 고치는 즉시 다시 검사하고, 초점은 입력 칸에 둔다.
  await field.fill('2028/02/29');
  await expect(alert).toContainText('연도-월-일로 적어 주세요');
  await expect(field).toBeFocused();
  await field.fill('2028-04-01');
  await expect(alert).toContainText('2028-03-15까지의 날짜만');
  await field.fill('');
  await expect(alert).toHaveText('');
  await expect(field).not.toHaveAttribute('aria-invalid', /.*/);
  await expect(main(page).getByText('확정한 날짜: 없음', { exact: true })).toBeVisible();

  const native = main(page).getByLabel('행사 날짜 (네이티브 입력)');
  await expect(native).toHaveAttribute('type', 'date');
  await expect(native).toHaveAttribute('min', '2028-02-01');
  await expect(native).toHaveAttribute('max', '2028-03-15');
});

test('14.7 the calendar crosses the leap day and month end, stops at the range, and returns focus on cancel and on choose', async ({
  page,
}) => {
  await page.goto(url('date-picker'));
  const field = main(page).getByRole('textbox', { name: '행사 날짜', exact: true });
  const open = button(page, '달력 열기');
  const dialog = page.getByRole('dialog', { name: '행사 날짜 고르기' });
  const focused = dialog.locator('td:focus');
  const month = dialog.locator('[aria-live="polite"]');

  await field.fill('2028-02-28');
  await field.blur();
  await press(page, open, 'Enter');
  await expect(dialog).toBeVisible();
  await expect(focused).toHaveAttribute('aria-label', /2028년 2월 28일/);
  await expect(focused).toHaveAttribute('aria-selected', 'true');
  await expect(dialog.locator('td[tabindex="0"]')).toHaveCount(1);
  await expect(dialog.locator('td[aria-current="date"]')).toHaveAttribute(
    'aria-label',
    /2월 10일.*오늘/,
  );

  await page.keyboard.press('ArrowRight');
  await expect(focused).toHaveAttribute('aria-label', /2028년 2월 29일/);
  await page.keyboard.press('ArrowRight');
  await expect(focused).toHaveAttribute('aria-label', /2028년 3월 1일/);
  await expect(month).toHaveText('2028년 3월');
  await page.keyboard.press('PageUp');
  await expect(focused).toHaveAttribute('aria-label', /2028년 2월 1일/);
  await page.keyboard.press('ArrowLeft');
  await expect(focused).toHaveAttribute('aria-label', /2028년 2월 1일/);

  // 2028-02-08은 화요일이다. 일요일에 시작하는 주의 끝은 12일, 처음은 6일이다.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('End');
  await expect(focused).toHaveAttribute('aria-label', /2월 12일 토요일/);
  await page.keyboard.press('Home');
  await expect(focused).toHaveAttribute('aria-label', /2월 6일 일요일/);
  await expect(dialog.locator('td[tabindex="0"]')).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await expect(field).toHaveValue('2028-02-28');

  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
  await expect(field).toHaveValue('2028-02-29');

  await page.keyboard.press('Enter');
  await expect(dialog.locator('td[aria-selected="true"]')).toHaveCount(1);
  await page.keyboard.press('PageDown');
  await expect(focused).toHaveAttribute('aria-label', /2028년 3월 15일/);
  await page.keyboard.press('ArrowDown');
  await expect(focused).toHaveAttribute('aria-label', /2028년 3월 15일/);
  await expect(dialog.locator('td[aria-disabled="true"]')).toHaveCount(16);
  await dialog.locator('td[aria-disabled="true"]').first().click();
  await expect(dialog).toBeVisible();
  await expect(field).toHaveValue('2028-02-29');

  // 키 대신 버튼으로도 달을 넘긴다.
  await dialog.getByRole('button', { name: '이전 달' }).click();
  await expect(month).toHaveText('2028년 2월');
  await expect(focused).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: '이전 달' })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
  await dialog.getByRole('button', { name: '취소' }).click();
  await expect(dialog).toBeHidden();
  await expect(field).toHaveValue('2028-02-29');
});

test('14.7 the week start changes the columns and Home, not the value, and the English calendar names full dates', async ({
  page,
}) => {
  await page.goto(url('date-picker'));
  await main(page).getByLabel('주 시작 요일').selectOption('1');
  await press(page, button(page, '달력 열기'), 'Enter');
  const dialog = page.getByRole('dialog', { name: '행사 날짜 고르기' });
  await expect(dialog.getByRole('columnheader').first()).toHaveText('월');
  await expect(dialog.getByRole('columnheader').first()).toHaveAttribute('abbr', '월요일');
  await expect(dialog.locator('td:focus')).toHaveAttribute('aria-label', /2월 10일 목요일, 오늘/);
  await page.keyboard.press('Home');
  await expect(dialog.locator('td:focus')).toHaveAttribute('aria-label', /2월 7일 월요일/);
  await page.keyboard.press('Escape');
  await expect(main(page).getByText('확정한 날짜: 없음', { exact: true })).toBeVisible();

  await useLocale(page, 'en');
  await page.goto(url('date-picker'));
  await press(page, button(page, 'Open calendar'), 'Enter');
  const english = page.getByRole('dialog', { name: 'Choose the event date' });
  await expect(english.locator('td:focus')).toHaveAttribute(
    'aria-label',
    'Thursday, February 10, 2028, today',
  );
  await expect(english.locator('[aria-live="polite"]')).toHaveText('February 2028');
});

test('14.8 the grid renders 6 of 24 rows, tells the total and 1-based row numbers, and keeps focus while the window follows', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  const grid = main(page).getByRole('grid', { name: '회차 격자 (일부만 그림, 교육 예시)' });
  const rows = grid.locator('tbody tr');
  await expect(rows).toHaveCount(6);
  await expect(grid).toHaveAttribute('aria-rowcount', '25');
  await expect(grid.locator('thead tr')).toHaveAttribute('aria-rowindex', '1');
  await expect(rows.first()).toHaveAttribute('aria-rowindex', '2');
  await expect(
    main(page).getByText('전체 24개 가운데 1~6번째 행을 그렸습니다.').first(),
  ).toBeVisible();
  await expect(button(page, '이전 6개').first()).toHaveAttribute('aria-disabled', 'true');

  await grid.locator('[tabindex="0"]').focus();
  await repeatKey(page, 'ArrowDown', 6);
  await expect(rowHeader(grid, 'S06')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(rowHeader(grid, 'S07')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(rowHeader(grid, 'S08')).toBeFocused();
  await expect(rows).toHaveCount(6);
  await expect(rows.first()).toHaveAttribute('aria-rowindex', '4');
  await expect(sessionRow(grid, 'S08')).toHaveAttribute('aria-rowindex', '9');
  await expect(observedValue(page, '전체 자료의 행 수 (상태)')).toHaveText('24');
  await expect(observedValue(page, '문서에 있는 자료 행의 수 (DOM)')).toHaveText('6');

  // 창을 옮기면 활성 행은 문서에서 사라지고, Tab 정지는 보이는 첫 행이 맡는다.
  await press(page, button(page, '다음 6개').first(), 'Enter');
  await expect(rows.first()).toHaveAttribute('aria-rowindex', '10');
  await expect(rowHeader(grid, 'S08')).toHaveCount(0);
  await expect(observedValue(page, '활성 셀의 회차 ID (상태)')).toHaveText('S08');
  await expect(observedValue(page, '그 행이 문서에 있는지')).toHaveText('아니요');
  await expect(grid.locator('[tabindex="0"]')).toHaveCount(1);
  await expect(rowHeader(grid, 'S09')).toHaveAttribute('tabindex', '0');
});

test('14.8 sorting renumbers the rendered rows and deleting lowers the total and hands focus to the next row', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  const grid = main(page).getByRole('grid', { name: '회차 격자 (일부만 그림, 교육 예시)' });
  await press(page, grid.getByRole('button', { name: /^좌석/ }), 'Enter');
  // 좌석 오름차순의 처음 여섯: 10, 12, 14, 16, 16, 18
  await expect(grid.getByRole('rowheader')).toHaveText(['S24', 'S17', 'S10', 'S06', 'S20', 'S03']);
  await expect(sessionRow(grid, 'S24')).toHaveAttribute('aria-rowindex', '2');
  await expect(grid.locator('[aria-sort]')).toHaveCount(1);

  await press(page, grid.getByRole('button', { name: 'S24 삭제', exact: true }), 'Enter');
  await expect(grid.getByRole('button', { name: 'S17 삭제', exact: true })).toBeFocused();
  await expect(grid).toHaveAttribute('aria-rowcount', '24');
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-rowindex', '2');
  await expect(grid.locator('tbody tr')).toHaveCount(6);
  await expect(main(page).getByText('전체 23개 가운데 1~6번째 행을 그렸습니다.')).toBeVisible();
});

test('14.8 the feed moves by article, releases busy on failure, cancel, and success, and learns its size on the last page', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  const feed = main(page).getByRole('feed', { name: '행사 운영 소식 (교육 예시)' });
  const articles = feed.getByRole('article');
  await expect(articles).toHaveCount(3);
  await expect(articles.first()).toHaveAccessibleName('한강홀 좌석 배치 변경');
  await expect(articles.first()).toHaveAttribute('aria-posinset', '1');
  await expect(articles.first()).toHaveAttribute('aria-setsize', '-1');
  await expect(feed.locator('[aria-rowindex]')).toHaveCount(0);
  await expect(feed).toHaveAttribute('aria-busy', 'false');

  await press(page, button(page, '다음 글'), 'Enter');
  await expect(articles.first()).toBeFocused();
  await repeatKey(page, 'PageDown', 3);
  await expect(articles.nth(2)).toBeFocused();
  await page.keyboard.press('PageUp');
  await expect(articles.nth(1)).toBeFocused();
  await press(page, button(page, '다음 글'), 'Enter');
  await expect(articles.nth(2)).toBeFocused();

  await press(page, button(page, '글 더 보기'), 'Enter');
  await expect(feed).toHaveAttribute('aria-busy', 'true');
  await press(page, button(page, '실패 응답'), 'Enter');
  await expect(feed).toHaveAttribute('aria-busy', 'false');
  await expect(
    main(page).getByText('글을 더 가져오지 못했습니다. 다시 시도할 수 있습니다.'),
  ).toBeVisible();
  await expect(articles).toHaveCount(3);

  await press(page, button(page, '다시 시도'), 'Enter');
  await press(page, button(page, '요청 취소'), 'Enter');
  await expect(feed).toHaveAttribute('aria-busy', 'false');
  await expect(main(page).getByText('요청을 취소했습니다.')).toBeVisible();
  await expect(articles).toHaveCount(3);

  await press(page, button(page, '글 더 보기'), 'Enter');
  await press(page, button(page, '성공 응답'), 'Enter');
  await expect(articles).toHaveCount(6);
  await expect(feed).toHaveAttribute('aria-busy', 'false');
  await expect(articles.first()).toHaveAttribute('aria-setsize', '-1');
  // 새 글이 붙어도 초점은 누른 곳에 남는다.
  await expect(button(page, '성공 응답')).toBeFocused();

  await press(page, button(page, '글 더 보기'), 'Enter');
  await press(page, button(page, '성공 응답'), 'Enter');
  await expect(feed.locator('article[aria-setsize="9"]')).toHaveCount(9);
  await expect(articles.last()).toHaveAttribute('aria-posinset', '9');
  await expect(button(page, '더 볼 글이 없습니다')).toHaveAttribute('aria-disabled', 'true');

  await press(page, articles.last(), 'Control+End');
  await expect(button(page, '더 볼 글이 없습니다')).toBeFocused();
  await press(page, articles.last(), 'Control+Home');
  const skip = main(page).getByRole('link', { name: '글 목록 다음 본문으로 건너뛰기' });
  await expect(skip).toBeFocused();
  const after = main(page)
    .locator('p[tabindex="-1"]')
    .filter({ hasText: '글 목록 다음 본문입니다.' });
  await expect(skip).toHaveAttribute('href', `#${await after.getAttribute('id')}`);
});

test('14.8 keeps the in-body next-article and load-more buttons apart from the one next-page link to 15.1', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  // 본문의 두 버튼은 문서 사이를 옮기지 않는다. 다음 페이지 링크를 누르기 전에 따로 있는지 본다.
  await expect(button(page, '다음 글')).toHaveCount(1);
  await expect(button(page, '글 더 보기')).toHaveCount(1);
  const next = page.getByRole('navigation', { name: nextNav.ko }).getByRole('link');
  await expect(next).toHaveCount(1);
  await expect(next).toHaveAccessibleName(escaped(afterChapter.ko.label));
  await expect(next).toHaveAttribute('href', url(afterChapter.id));
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${url(afterChapter.id)}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(afterChapter.ko.h1);
});

test('14.8 final task: a late answer is ignored, S17 goes 12 → cancel 12 → 15, sorting takes it out of the rendered range, and finding again reaches it', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  const search = main(page).getByRole('searchbox', { name: '회차 찾기 (회차 ID나 행사장 이름)' });
  const grid = main(page).getByRole('grid', { name: '회차 격자 (최종 과업, 교육 예시)' });
  const results = main(page).getByRole('region', { name: '찾은 회차' });
  const go = button(page, 'S17로 가기');
  const seats = observedValue(page, 'S17의 좌석 (자료)');
  const selected = observedValue(page, '선택한 회차 (상태)');
  const cell = seatsCell(grid, 'S17');
  const editor = grid.getByRole('textbox', { name: 'S17 좌석 수', exact: true });

  // ① A="S1", B="S17". B에 먼저, A에 나중에 응답한다.
  await search.fill('S1');
  await page.keyboard.press('Enter');
  await search.fill('S17');
  await page.keyboard.press('Enter');
  await expect(results).toHaveAttribute('aria-busy', 'true');
  await press(page, button(page, '#2 “S17” 성공 응답'), 'Enter');
  await expect(results).toHaveAttribute('aria-busy', 'false');
  await expect(results.getByText(/^S17 · .+ · 12석$/)).toBeVisible();
  await press(page, button(page, '#1 “S1” 성공 응답'), 'Enter');
  await expect(observedValue(page, '무시한 검색 응답')).toHaveText('1건');
  await expect(results.getByRole('button')).toHaveCount(1);

  // ② 선택 확인. 24행 가운데 S17은 17번째 자료 행이라 행 번호가 18이다.
  await expect(rowHeader(grid, 'S17')).toHaveCount(0);
  await press(page, go, 'Enter');
  await expect(rowHeader(grid, 'S17')).toBeFocused();
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-selected', 'true');
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-rowindex', '18');
  await expect(grid.locator('tbody tr')).toHaveCount(6);
  await expect(selected).toHaveText('S17');
  await expect(seats).toHaveText('12');

  // ③ 첫 편집은 취소, 두 번째는 확정.
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(cell).toBeFocused();
  await page.keyboard.press('Enter');
  await editor.fill('15');
  await page.keyboard.press('Escape');
  await expect(cell).toBeFocused();
  await expect(cell).toHaveText('12');
  await expect(seats).toHaveText('12');
  await page.keyboard.press('Enter');
  await editor.fill('15');
  await page.keyboard.press('Enter');
  await expect(cell).toBeFocused();
  await expect(cell).toHaveText('15');
  await expect(seats).toHaveText('15');
  await expect(selected).toHaveText('S17');

  // ④ 정렬하면 S17은 세 번째(10, 14, 15)가 되어 그린 범위 밖으로 나간다.
  await press(page, grid.getByRole('button', { name: /^좌석/ }), 'Enter');
  await expect(rowHeader(grid, 'S17')).toHaveCount(0);
  await expect(observedValue(page, 'S17 행이 문서에 있는지')).toHaveText('아니요');
  await expect(selected).toHaveText('S17');
  await expect(seats).toHaveText('15');

  await expect(results.getByText(/^S17 · .+ · 15석$/)).toBeVisible();
  await press(page, go, 'Enter');
  await expect(rowHeader(grid, 'S17')).toBeFocused();
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-rowindex', '4');
  await expect(sessionRow(grid, 'S17')).toHaveAttribute('aria-selected', 'true');
  await expect(cell).toHaveText('15');

  // ⑤ 기록 칸과 풀이.
  await expect(main(page).getByRole('textbox', { name: /^과업 기록 — / })).toHaveCount(6);
  await main(page).getByText('풀이 보기 — 과업 기록').click();
  await expect(
    main(page).getByRole('table', { name: '풀이 (교육 예시) — 과업 기록' }),
  ).toBeVisible();
});

test('14.8 final task alternative: deleting S17 hands focus to the next row and leaves no selection or result for it', async ({
  page,
}) => {
  await page.goto(url('virtualized-lists'));
  const search = main(page).getByRole('searchbox', { name: '회차 찾기 (회차 ID나 행사장 이름)' });
  const grid = main(page).getByRole('grid', { name: '회차 격자 (최종 과업, 교육 예시)' });
  const results = main(page).getByRole('region', { name: '찾은 회차' });

  await search.fill('S17');
  await page.keyboard.press('Enter');
  await press(page, button(page, '#1 “S17” 성공 응답'), 'Enter');
  await press(page, button(page, 'S17로 가기'), 'Enter');
  await expect(rowHeader(grid, 'S17')).toBeFocused();

  await press(page, grid.getByRole('button', { name: 'S17 삭제', exact: true }), 'Enter');
  await expect(grid.getByRole('button', { name: 'S18 삭제', exact: true })).toBeFocused();
  await expect(grid).toHaveAttribute('aria-rowcount', '24');
  await expect(observedValue(page, '선택한 회차 (상태)')).toHaveText('없음');
  await expect(observedValue(page, 'S17의 좌석 (자료)')).toHaveText('자료에 없음');
  await expect(results.getByRole('button')).toHaveCount(0);
  await expect(main(page).getByText('“S17”에 맞는 회차가 없습니다.')).toBeVisible();

  await press(page, button(page, '처음 상태로').last(), 'Enter');
  await expect(observedValue(page, 'S17의 좌석 (자료)')).toHaveText('12');
  await expect(search).toHaveValue('');
});

test('14.3 while a new search is pending the old suggestions cannot be pointed at or committed', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);

  await field.fill('서울');
  await press(page, button(page, '#1 “서울” 성공 응답'), 'Enter');
  await expect(popup(page).getByRole('option')).toHaveCount(1);

  // 글자를 더 치면 새 요청이 나간다. 응답 전에는 지난 후보 “서울”을 가리킬 수 없다.
  await field.focus();
  await page.keyboard.press('End');
  await field.pressSequentially('귀');
  await expect(status(page)).toHaveText('“서울귀” 후보를 찾는 중');
  await page.keyboard.press('ArrowDown');
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await page.keyboard.press('Enter');
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
  await expect(field).toHaveValue('서울귀');
  await expect(field).toBeFocused();
});

test('14.3 and 14.5 a keydown flagged as composing does not commit (synthetic event, not a real input method)', async ({
  page,
}) => {
  await page.goto(url('combobox-autocomplete'));
  const field = city(page);
  await field.fill('서울');
  await press(page, button(page, '#1 “서울” 성공 응답'), 'Enter');
  await press(page, field, 'ArrowDown');
  await expectActive(page, '서울');
  await field.dispatchEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true });
  await expect(committed(page)).toHaveText('확정한 도시: 부산');
  await expectActive(page, '서울');
  await page.keyboard.press('Enter');
  await expect(committed(page)).toHaveText('확정한 도시: 서울');

  await page.goto(url('grid-interaction'));
  const grid = main(page).getByRole('grid', { name: '회차 편집 (교육 예시)' });
  const editor = grid.getByRole('textbox', { name: 'S17 좌석 수', exact: true });
  await press(page, seatsCell(grid, 'S17'), 'Enter');
  await editor.fill('15');
  await editor.dispatchEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true });
  await expect(editor).toBeFocused();
  await editor.dispatchEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true });
  await expect(editor).toHaveValue('15');
  await page.keyboard.press('Escape');
  await expect(seatsCell(grid, 'S17')).toHaveText('12');
});

test('14.6 a region that answered empty is an end node that cannot be selected as a session', async ({
  page,
}) => {
  await page.goto(url('tree-and-treegrid'));
  const tree = main(page).getByRole('tree', { name: '지역별 회차 (교육 예시)' });
  const stop = tree.locator('[role="treeitem"][tabindex="0"]');

  await press(page, stop, 'End');
  await page.keyboard.press('ArrowRight');
  await press(page, button(page, '빈 응답'), 'Enter');
  await expect(stop).not.toHaveAttribute('aria-expanded');
  await expect(stop).not.toHaveAttribute('aria-selected');
  await press(page, stop, 'Enter');
  await page.keyboard.press('Space');
  await expect(main(page).getByText('선택한 회차: 없음', { exact: true })).toBeVisible();
  await expect(tree.locator('[aria-selected="true"]')).toHaveCount(0);
  await expect(tree.getByRole('treeitem')).toHaveCount(3);
});
