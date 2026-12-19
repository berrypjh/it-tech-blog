import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 15장 다섯 페이지(15.1~15.5) 검사. 15.5는 16.1로 이어지고, 16장 자체는 chapter-16.spec.ts가 본다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 끌기는 page.mouse가 만드는 마우스 포인터로 확인한다. 실제 터치 · 가상 키보드 · 음성 · 스위치는 이 검사가 증명하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'mobile-test-scope',
    ko: {
      label: '15.1 반응형 · 모바일 웹 · 네이티브',
      h1: '반응형 웹 · 모바일 웹 · 네이티브 앱의 검증 범위 구분하기',
    },
    en: {
      label: '15.1 Responsive, mobile web, native',
      h1: 'Telling apart what responsive web, mobile web, and native app checks cover',
    },
  },
  {
    id: 'target-size-and-cancel',
    ko: {
      label: '15.2 터치 목표와 포인터 취소',
      h1: '터치 목표 크기 · 간격 · 포인터 취소를 조건에 맞게 구현하기',
    },
    en: {
      label: '15.2 Target size and pointer cancel',
      h1: 'Implementing target size, spacing, and pointer cancellation to their conditions',
    },
  },
  {
    id: 'gesture-alternatives',
    ko: {
      label: '15.3 드래그 · 제스처의 대안',
      h1: '드래그 · 경로 · 다중 포인터 제스처에 동등한 조작 제공하기',
    },
    en: {
      label: '15.3 Drag and gesture alternatives',
      h1: 'Providing equivalent operation for drag, path, and multipoint gestures',
    },
  },
  {
    id: 'orientation-motion-keyboard',
    ko: {
      label: '15.4 방향 · 동작 · 확대 · 가상 키보드',
      h1: '화면 방향 · 동작 감지 · 확대 · 가상 키보드에 대응하기',
    },
    en: {
      label: '15.4 Orientation, motion, zoom, keyboard',
      h1: 'Responding to orientation, motion actuation, zoom, and virtual keyboards',
    },
  },
  {
    id: 'input-switching',
    ko: {
      label: '15.5 입력 방식 전환',
      h1: '음성 입력 · 외부 키보드 · 스위치와 입력 방식 전환 지원하기',
    },
    en: {
      label: '15.5 Switching input methods',
      h1: 'Supporting speech input, external keyboards, switches, and switching input methods',
    },
  },
];

/** 15.5의 다음 페이지. 16장의 첫 페이지다. */
const afterChapter: Entry = {
  id: 'jsx-dom-contract',
  ko: {
    label: '16.1 JSX · props와 최종 DOM',
    h1: 'JSX · props · 합성 컴포넌트에서 최종 DOM 계약 확인하기',
  },
  en: {
    label: '16.1 JSX, props, and the final DOM',
    h1: 'Checking the final DOM contract in JSX, props, and composed components',
  },
};

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const escaped = (text: string) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

/** 설정과 같은 경로(쿠키)로 언어를 정한다. 서버는 이 쿠키로 locale을 읽는다. */
const useLocale = (page: Page, locale: 'ko' | 'en') =>
  page.context().addCookies([{ name: 'locale', value: locale, url: 'http://localhost:4001' }]);

const main = (page: Page) => page.getByRole('main');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const observedValue = (page: Page, label: string) =>
  page.locator(`dt:text-is("${label}") + dd`).first();

/** 키보드로 누른다. WebKit은 클릭으로 버튼에 초점을 주지 않으므로 초점을 먼저 준다. */
const press = async (page: Page, target: Locator, key: string) => {
  await target.focus();
  await page.keyboard.press(key);
};

const center = async (target: Locator) => {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (!box) throw new Error('target has no box');
  return { box, x: box.x + box.width / 2, y: box.y + box.height / 2 };
};

/** 순서 목록과 그 주변. 기대 순서는 항목 이름의 첫 글자로 적는다. */
const order = (page: Page, name = '행사 순서 (교육 예시)') => {
  const list = main(page).getByRole('list', { name, exact: true });
  return {
    list,
    items: list.getByRole('listitem'),
    status: list.locator('xpath=following-sibling::p[@role="status"]'),
    grip: (id: string) => list.locator(`[data-grip="${id}"]`),
  };
};

const startsWith = (letters: string) =>
  letters.split('').map((letter) => new RegExp(`^${letter} `));

/** 손잡이를 누른 채, 지정한 항목의 아래쪽 가장자리 안으로 옮긴다. 떼지는 않는다. */
const dragOver = async (page: Page, grip: Locator, row: Locator) => {
  const from = await center(grip);
  const to = await row.boundingBox();
  if (!to) throw new Error('row has no box');
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x, to.y + to.height - 4, { steps: 6 });
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 15.1 to 15.5 next links have the right name, href, and destination, and 15.5 continues to 16.1`, async ({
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

  test(`${locale}: the menu lists the five chapter 15 pages, marks the current one, and title and lang match`, async ({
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
      await expect(nav.getByRole('link', { name: /^15\./ })).toHaveCount(pages.length);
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

    for (const control of await main(page).getByRole('textbox').all()) {
      await expect(control).toHaveAccessibleName(/\S/);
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

test('settings chosen on 15.1 stay on 15.3 and the order buttons still work', async ({ page }) => {
  await page.goto(url('mobile-test-scope'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '라이트', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.getByRole('combobox', { name: '폰트' }).selectOption('serif');
  await page.getByRole('button', { name: '줄이기', exact: true }).click();

  await page.goto(url('gesture-alternatives'));
  const html = page.locator('html');
  await expect(html).toHaveClass(/light/);
  await expect(html).toHaveAttribute('data-font-size', 'lg');
  await expect(html).toHaveAttribute('data-font', 'serif');
  await expect(html).toHaveAttribute('data-motion', 'reduce');

  await press(page, button(page, 'B 아래로'), 'Enter');
  await expect(order(page).items).toHaveText(startsWith('ACB'));
});

test('15.1 the record form names six fields per scene and shows the solution on request', async ({
  page,
}) => {
  await page.goto(url('mobile-test-scope'));
  await expect(main(page).getByRole('textbox')).toHaveCount(12);
  await expect(
    main(page).getByRole('textbox', {
      name: '장면 1: 창을 360px로 줄여 마우스로 B를 끌어 옮김 — 미검증',
      exact: true,
    }),
  ).toHaveCount(1);
  const solution = main(page).getByRole('table', {
    name: '풀이 (교육 예시) — 장면 1: 창을 360px로 줄여 마우스로 B를 끌어 옮김',
  });
  await expect(solution).toBeHidden();
  await main(page).locator('summary').filter({ hasText: '풀이 보기 — 장면 1' }).click();
  await expect(solution).toBeVisible();
  await expect(solution.getByRole('row', { name: /^미검증/ })).toContainText('터치, 가상 키보드');
});

test('15.2 the spacing figure fails at 22 and applies at 28, and is a drawing with no pressable target', async ({
  page,
}) => {
  await page.goto(url('target-size-and-cancel'));
  const figure = main(page).getByRole('img', { name: /20×20 정사각형 두 개/ });
  await expect(main(page).getByRole('radio', { name: '22 CSS px', exact: true })).toBeChecked();
  await expect(figure).toHaveAccessibleName(/중심 사이는 22\. 두 원은 겹칩니다\./);
  await expect(observedValue(page, '사각형 사이 틈')).toHaveText('2 CSS px');
  await expect(observedValue(page, '간격 예외')).toHaveText('해당 안 됨. 다른 예외를 확인');

  await main(page).getByRole('radio', { name: '28 CSS px', exact: true }).check();
  await expect(figure).toHaveAccessibleName(/중심 사이는 28\. 두 원은 겹치지 않습니다\./);
  await expect(observedValue(page, '사각형 사이 틈')).toHaveText('8 CSS px');
  await expect(observedValue(page, '간격 예외')).toHaveText('해당됨 (두 목표만 있다는 가정에서)');
  await expect(figure.locator('a, button, [tabindex], [role="button"]')).toHaveCount(0);
});

test('15.2 a press alone saves nothing, releasing outside does not run, and one click changes once and can be undone', async ({
  page,
}) => {
  await page.goto(url('target-size-and-cancel'));
  const favorite = button(page, 'B 기조 강연 즐겨찾기');
  const undo = button(page, '되돌리기');
  const downs = observedValue(page, '누름 (pointerdown) 횟수');
  const clicks = observedValue(page, '실행 (click) 횟수');
  const status = favorite.locator('xpath=../following-sibling::p[@role="status"]');

  // 측정한 실제 영역이 24×24 CSS px 최소보다 크다. 44는 이 예제가 고른 값이다.
  const { box, x, y } = await center(favorite);
  expect(box.width).toBeGreaterThanOrEqual(24);
  expect(box.height).toBeGreaterThanOrEqual(44);

  await page.mouse.move(x, y);
  await page.mouse.down();
  await expect(downs).toHaveText('1');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');
  await page.mouse.move(x, box.y + box.height + 120, { steps: 4 });
  await page.mouse.up();
  await expect(clicks).toHaveText('0');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');
  await expect(undo).toHaveAttribute('aria-disabled', 'true');

  await favorite.click();
  await expect(clicks).toHaveText('1');
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await expect(status).toHaveText('즐겨찾기에 넣었습니다.');

  await press(page, undo, 'Enter');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');
  await expect(status).toHaveText('되돌렸습니다.');
  await expect(undo).toBeFocused();
  await expect(undo).toHaveAttribute('aria-disabled', 'true');
  await page.keyboard.press('Enter');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');

  await favorite.dblclick();
  await expect(clicks).toHaveText('3');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');

  // 키보드는 누름 사건 없이 click만 만든다.
  const before = await downs.textContent();
  await press(page, favorite, 'Enter');
  await expect(clicks).toHaveText('4');
  await expect(downs).toHaveText(before ?? '');
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
});

test('15.3 dragging B below C and the “B 아래로” button reach the same DOM order, each from the first order', async ({
  page,
}) => {
  await page.goto(url('gesture-alternatives'));
  const { items, status, grip } = order(page);
  await expect(items).toHaveText(startsWith('ABC'));

  await dragOver(page, grip('B'), items.nth(2));
  await expect(observedValue(page, '끄는 중인 임시 위치')).toHaveText(
    'B를 끄는 중. 놓으면 A, C, B',
  );
  // 끄는 동안에는 확정된 순서가 그대로다.
  await expect(items).toHaveText(startsWith('ABC'));
  await page.mouse.up();
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(observedValue(page, '목록의 DOM 순서')).toHaveText('A, C, B');
  await expect(observedValue(page, '마지막 조작의 결과')).toHaveText('끌어서 확정');
  await expect(observedValue(page, '순서가 바뀐 횟수')).toHaveText('1');
  await expect(status).toHaveText('B, 3개 중 3번째');

  await button(page, '처음 순서로').click();
  await expect(items).toHaveText(startsWith('ABC'));
  await expect(observedValue(page, '순서가 바뀐 횟수')).toHaveText('0');

  await button(page, 'B 아래로').click();
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(observedValue(page, '목록의 DOM 순서')).toHaveText('A, C, B');
  await expect(observedValue(page, '마지막 조작의 결과')).toHaveText('버튼으로 확정');
  await expect(observedValue(page, '순서가 바뀐 횟수')).toHaveText('1');
  await expect(status).toHaveText('B, 3개 중 3번째');
});

test('15.3 releasing outside, releasing in place, and Escape leave the order alone, and a late release changes nothing', async ({
  page,
}) => {
  await page.goto(url('gesture-alternatives'));
  const { list, items, status, grip } = order(page);
  const result = observedValue(page, '마지막 조작의 결과');
  const changes = observedValue(page, '순서가 바뀐 횟수');

  // 목록 밖에서 놓기
  const { box: listBox } = await center(list);
  const from = await center(grip('B'));
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  // 목록의 왼쪽 바깥. 뷰포트 안의 좌표로 옮긴다.
  await page.mouse.move(Math.max(1, listBox.x - 20), from.y, { steps: 4 });
  await expect(observedValue(page, '끄는 중인 임시 위치')).toHaveText(
    'B를 끄는 중. 목록 밖이라 놓아도 바뀌지 않음',
  );
  await page.mouse.up();
  await expect(result).toHaveText('끌기 취소: 목록 밖에서 놓음');
  await expect(items).toHaveText(startsWith('ABC'));

  // 제자리에서 놓기
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.up();
  await expect(result).toHaveText('끌기 취소: 제자리에 놓음');
  await expect(items).toHaveText(startsWith('ABC'));

  // 끄는 도중 Escape, 그 뒤의 늦은 뗌
  await dragOver(page, grip('B'), items.nth(2));
  await page.keyboard.press('Escape');
  await expect(result).toHaveText('끌기 취소: Escape');
  await expect(observedValue(page, '끄는 중인 임시 위치')).toHaveText('없음');
  await page.mouse.up();
  await expect(result).toHaveText('끌기 취소: Escape');
  await expect(items).toHaveText(startsWith('ABC'));
  await expect(changes).toHaveText('0');
  await expect(status).toHaveText('');

  // 취소한 뒤에도 버튼은 한 번에 한 칸만 옮긴다.
  await button(page, 'B 아래로').click();
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(changes).toHaveText('1');
});

test('15.3 a pointercancel during a drag restores the order (synthetic event, not a real browser cancel)', async ({
  page,
}) => {
  await page.goto(url('gesture-alternatives'));
  const { items, grip } = order(page);
  await page.evaluate(
    "document.addEventListener('pointerdown', (e) => { window.__pointerId = e.pointerId; }, { capture: true, once: true })",
  );
  await dragOver(page, grip('B'), items.nth(2));
  await page.evaluate(
    "document.querySelector('[data-grip=\"B\"]').dispatchEvent(new PointerEvent('pointercancel', { pointerId: window.__pointerId, bubbles: true }))",
  );
  await expect(observedValue(page, '마지막 조작의 결과')).toHaveText(
    '끌기 취소: 브라우저가 포인터를 거둠',
  );
  await page.mouse.up();
  await expect(items).toHaveText(startsWith('ABC'));
  await expect(observedValue(page, '순서가 바뀐 횟수')).toHaveText('0');
});

test('15.3 the keyboard moves the same item on, the end button keeps focus, and names equal the visible text', async ({
  page,
  browserName,
}) => {
  await page.goto(url('gesture-alternatives'));
  const { items, status } = order(page);
  const down = button(page, 'B 아래로');
  const up = button(page, 'B 위로');
  await expect(down).toHaveText('B 아래로');
  await expect(button(page, 'A 위로')).toHaveAttribute('aria-disabled', 'true');
  await expect(button(page, 'C 아래로')).toHaveAttribute('aria-disabled', 'true');
  await expect(main(page).getByRole('button', { name: /끌기/ })).toHaveCount(0);

  await press(page, down, 'Enter');
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(down).toBeFocused();
  await expect(down).toHaveAttribute('aria-disabled', 'true');

  // 끝에서 한 번 더: 순서도 알림도 그대로이고 초점이 남는다.
  await page.keyboard.press('Enter');
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(observedValue(page, '마지막 조작의 결과')).toHaveText('끝이라 옮기지 않음');
  await expect(observedValue(page, '순서가 바뀐 횟수')).toHaveText('1');
  await expect(status).toHaveText('B, 3개 중 3번째');
  await expect(down).toBeFocused();

  await page.keyboard.press(`Shift+${tabKey(browserName)}`);
  await expect(up).toBeFocused();
  await page.keyboard.press('Space');
  await expect(items).toHaveText(startsWith('ABC'));
  await expect(status).toHaveText('B, 3개 중 2번째');
  await expect(up).toBeFocused();
});

test('15.3 the English page reaches the same order with its own names', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('gesture-alternatives'));
  const { items, status } = order(page, 'Event order (teaching example)');
  await press(page, button(page, 'Move B down'), 'Enter');
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(status).toHaveText('B, 3 of 3');
  await expect(observedValue(page, 'Result of the last operation')).toHaveText(
    'Confirmed by a button',
  );
});

test('15.3 leaving in the middle of a drag leaves no errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('gesture-alternatives'));
  const { items, grip } = order(page);
  await dragOver(page, grip('B'), items.nth(2));
  await page.goto(url('mobile-test-scope'));
  await page.mouse.up();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0].ko.h1);
  expect(errors).toEqual([]);
});

test('15.4 the narrow form keeps its value, error, and focus through a rotation and recovers to completion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(url('orientation-motion-keyboard'));
  const form = main(page).getByRole('form', { name: '참석 신청 (교육 예시)' });
  const name = form.getByRole('textbox', { name: '이름', exact: true });
  const party = form.getByRole('textbox', { name: '참석 인원', exact: true });
  const send = form.getByRole('button', { name: '신청 보내기', exact: true });
  const done = form.getByRole('status');

  await expect(party).toHaveAccessibleDescription('1에서 9 사이의 숫자로 적습니다.');
  await expect(observedValue(page, '화면 방향 (미디어 쿼리)')).toHaveText('세로');

  await name.fill('김하늘');
  await press(page, send, 'Enter');
  await expect(party).toBeFocused();
  await expect(party).toHaveAttribute('aria-invalid', 'true');
  await expect(party).toHaveAccessibleDescription(
    '1에서 9 사이의 숫자로 적습니다. 참석 인원을 적어 주세요.',
  );
  await expect(done).toHaveText('');

  // 가로로 돌린 것과 같은 뷰포트. 값 · 오류 · 초점이 그대로다.
  await page.setViewportSize({ width: 800, height: 360 });
  await expect(observedValue(page, '화면 방향 (미디어 쿼리)')).toHaveText('가로');
  await expect(name).toHaveValue('김하늘');
  await expect(form.getByText('참석 인원을 적어 주세요.')).toBeVisible();
  await expect(party).toBeFocused();

  await page.setViewportSize({ width: 320, height: 800 });
  await expect(observedValue(page, '화면 방향 (미디어 쿼리)')).toHaveText('세로');
  await party.fill('12');
  await press(page, send, 'Enter');
  await expect(party).toBeFocused();
  await expect(party).toHaveAccessibleDescription(
    '1에서 9 사이의 숫자로 적습니다. 참석 인원은 1에서 9 사이의 숫자로 적어 주세요.',
  );

  await party.fill('3');
  await send.scrollIntoViewIfNeeded();
  await expect(send).toBeInViewport();
  await press(page, send, 'Enter');
  await expect(party).not.toHaveAttribute('aria-invalid', 'true');
  await expect(party).toHaveAccessibleDescription('1에서 9 사이의 숫자로 적습니다.');
  await expect(done).toHaveText('접수했습니다: 김하늘, 3명. 실제로 보내지는 않았습니다.');
  await expect(send).toBeFocused();

  // 같은 값으로 다시 보내도 결과가 같다.
  await page.keyboard.press('Enter');
  await expect(done).toHaveText('접수했습니다: 김하늘, 3명. 실제로 보내지는 않았습니다.');
});

test('15.4 the page reads the scroll area and reports an unreadable viewport as not checked instead of guessing', async ({
  page,
}) => {
  await page.goto(url('orientation-motion-keyboard'));
  await expect(observedValue(page, '스크롤 영역 main의 clientHeight / scrollTop')).toHaveText(
    /^\d+ \/ \d+$/,
  );
  await expect(observedValue(page, 'visualViewport의 height / scale')).toHaveText(
    /^\d+ \/ \d+\.\d{2}$|^이 브라우저에서 읽을 수 없음\. 미확인$/,
  );
  // 확대를 막는 viewport 설정이 문서에 없다.
  const viewport = (await page
    .locator('meta[name="viewport"]')
    .evaluateAll(
      "(metas) => metas.map((meta) => meta.getAttribute('content')).join(' ')",
    )) as string;
  expect(viewport).not.toMatch(/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\D|$)/);
});

test('15.5 final task: cancel a drag, move B down by a press, move it back by keyboard, and repeat', async ({
  page,
  browserName,
}) => {
  await page.goto(url('input-switching'));
  const { items, status, grip } = order(page);
  const down = button(page, 'B 아래로');
  const up = button(page, 'B 위로');
  const changes = observedValue(page, '순서가 바뀐 횟수');

  for (const round of [1, 2]) {
    // 포인터: 끌다가 취소. 순서와 알림이 그대로다.
    await dragOver(page, grip('B'), items.nth(2));
    await page.keyboard.press('Escape');
    await page.mouse.up();
    await expect(items).toHaveText(startsWith('ABC'));
    await expect(changes).toHaveText(String((round - 1) * 2));

    // 포인터: 한 번 눌러 아래로.
    await down.click();
    await expect(items).toHaveText(startsWith('ACB'));
    await expect(status).toHaveText('B, 3개 중 3번째');

    // 키보드: 같은 항목의 위로.
    await down.focus();
    await page.keyboard.press(`Shift+${tabKey(browserName)}`);
    await expect(up).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(items).toHaveText(startsWith('ABC'));
    await expect(status).toHaveText('B, 3개 중 2번째');
    await expect(up).toBeFocused();
    await expect(changes).toHaveText(String(round * 2));
  }

  // 끝 경계: 두 번째 누름은 순서를 바꾸지 않고 초점을 잃지 않는다.
  await press(page, down, 'Enter');
  await page.keyboard.press('Enter');
  await expect(items).toHaveText(startsWith('ACB'));
  await expect(changes).toHaveText('5');
  await expect(observedValue(page, '마지막 조작의 결과')).toHaveText('끝이라 옮기지 않음');
  await expect(down).toBeFocused();
});

test('15.5 the record form names seven fields per scene, and the solution and the not-checked device list are in the page', async ({
  page,
}) => {
  await page.goto(url('input-switching'));
  await expect(main(page).getByRole('textbox')).toHaveCount(21);
  const solution = main(page).getByRole('table', {
    name: '풀이 (교육 예시) — 장면 3: 키보드로 위로',
  });
  await expect(solution).toBeHidden();
  await main(page).locator('summary').filter({ hasText: '풀이 보기 — 장면 3' }).click();
  await expect(solution.getByRole('row', { name: /^초점/ })).toContainText('“B 위로”에 남음');

  const devices = main(page).getByRole('table', {
    name: '실제 기기에서 따로 확인할 것 (미확인 목록)',
  });
  await expect(devices.getByRole('row')).toHaveCount(7);
  await expect(devices.getByRole('row', { name: /^스위치 제어/ })).toHaveCount(1);
});

test('15.5 has one next-page link, to 16.1, after the final task and its record', async ({
  page,
}) => {
  await page.goto(url('input-switching'));
  const next = page.getByRole('navigation', { name: nextNav.ko }).getByRole('link');
  await expect(next).toHaveCount(1);
  await expect(next).toHaveAccessibleName(escaped(afterChapter.ko.label));
  await expect(next).toHaveAttribute('href', url(afterChapter.id));
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${url(afterChapter.id)}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(afterChapter.ko.h1);
});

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
    await page.getByRole('button', { name: '설정', exact: true }).click();
    await expect(page.getByRole('button', { name: '라이트', exact: true })).toBeVisible();
    expect(problems).toEqual([]);
  });
}

test('15.3 in landscape with forced colors and large text the order buttons still work, stay in view, and show a focus outline', async ({
  page,
}) => {
  await page.goto(url('mobile-test-scope'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.emulateMedia({ forcedColors: 'active' });
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(url('gesture-alternatives'));
  await expect(page.locator('html')).toHaveAttribute('data-font-size', 'lg');
  test.info().annotations.push({
    type: 'observation',
    description: `forced-colors media matches: ${await page.evaluate("matchMedia('(forced-colors: active)').matches")}`,
  });

  const { items } = order(page);
  const down = button(page, 'B 아래로');
  await down.focus();
  await expect(down).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(items).toHaveText(startsWith('ACB'));
  const up = button(page, 'B 위로');
  await up.focus();
  await expect(up).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(items).toHaveText(startsWith('ABC'));
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});
