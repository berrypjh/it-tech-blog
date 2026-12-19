import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 16장 여덟 페이지(16.1~16.8) 검사. 16.8의 다음 페이지는 17.1이다.
 * 이동은 Next Link를 눌러 일으키고, 이동 뒤의 초점 · 스크롤처럼 엔진마다 다를 수 있는 값은 단언하지 않고 관찰로 남긴다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다. useId가 만든 id의 글자는 검사하지 않고,
 * 라벨이 가리키는 입력과 참조가 닿는 요소로 확인한다. 화면 낭독기의 발화는 이 검사가 증명하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'jsx-dom-contract',
    ko: {
      label: '16.1 JSX · props와 최종 DOM',
      h1: 'JSX · props · 합성 컴포넌트에서 최종 DOM 계약 확인하기',
    },
    en: {
      label: '16.1 JSX, props, and the final DOM',
      h1: 'Checking the final DOM contract in JSX, props, and composed components',
    },
  },
  {
    id: 'stable-ids',
    ko: {
      label: '16.2 안정적인 ID와 관계',
      h1: '안정적인 ID로 라벨 · 설명 · 오류 관계 유지하기',
    },
    en: {
      label: '16.2 Stable IDs and relationships',
      h1: 'Keeping label, description, and error relationships with stable IDs',
    },
  },
  {
    id: 'focus-lifetime',
    ko: {
      label: '16.3 key · ref · Effect와 포커스 수명',
      h1: 'key · ref · Effect · 재렌더링 · 해제에 따른 포커스 수명 관리하기',
    },
    en: {
      label: '16.3 key, ref, Effect, and focus lifetime',
      h1: 'Managing the lifetime of focus across key, ref, Effect, re-rendering, and unmounting',
    },
  },
  {
    id: 'portal-overlays',
    ko: {
      label: '16.4 Portal과 오버레이',
      h1: 'Portal과 오버레이에서 DOM 순서 · 관계 · 복귀 유지하기',
    },
    en: {
      label: '16.4 Portals and overlays',
      h1: 'Keeping DOM order, relationships, and focus return in portals and overlays',
    },
  },
  {
    id: 'route-transitions',
    ko: {
      label: '16.5 경로 전환의 제목 · 포커스',
      h1: 'SPA 경로 전환의 제목 · 안내 · 포커스 · 뒤로 가기 설계하기',
    },
    en: {
      label: '16.5 Route transitions and focus',
      h1: 'Designing title, announcement, focus, and Back for SPA route transitions',
    },
  },
  {
    id: 'router-defaults',
    ko: {
      label: '16.6 Next.js 라우터의 기본 동작',
      h1: 'Next.js 라우터의 기본 동작과 애플리케이션의 책임 검증하기',
    },
    en: {
      label: '16.6 Next.js router defaults',
      h1: 'Verifying the Next.js router’s defaults and the application’s responsibilities',
    },
  },
  {
    id: 'streaming-states',
    ko: {
      label: '16.7 Hydration · Streaming 중간 상태',
      h1: 'SSR · Hydration · Suspense · Streaming의 중간 상태 설계하기',
    },
    en: {
      label: '16.7 Hydration and streaming states',
      h1: 'Designing the in-between states of SSR, hydration, Suspense, and streaming',
    },
  },
  {
    id: 'optimistic-recovery',
    ko: {
      label: '16.8 낙관적 갱신과 실패 복구',
      h1: '비동기 폼 · 낙관적 갱신 · 경쟁 상태 · 실패 복구 구현하기',
    },
    en: {
      label: '16.8 Optimistic updates and recovery',
      h1: 'Building async forms, optimistic updates, race handling, and failure recovery',
    },
  },
];

/** 16.8의 다음 페이지. 17장의 첫 페이지다. */
const afterChapter: Entry = {
  id: 'shadow-dom-boundaries',
  ko: {
    label: '17.1 Shadow DOM의 이름 · 포커스 경계',
    h1: 'Web Components · Shadow DOM의 이름 · 관계 · 포커스 경계',
  },
  en: {
    label: '17.1 Shadow DOM names and focus',
    h1: 'Names, relationships, and focus boundaries in Web Components and Shadow DOM',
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
const field = (page: Page, name: string) => main(page).getByRole('textbox', { name, exact: true });
const observedValue = (page: Page, label: string) =>
  page.locator(`dt:text-is("${label}") + dd`).first();

/** 키보드로 누른다. WebKit은 클릭으로 버튼에 초점을 주지 않으므로 초점을 먼저 준다. */
const press = async (page: Page, target: Locator, key: string) => {
  await target.focus();
  await page.keyboard.press(key);
};

const pageErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
};

/** 문서 전체의 중복 id와, 실습 틀 안에서 없는 요소를 가리키는 for · aria-describedby · aria-labelledby 수. */
const brokenRelations = (page: Page) =>
  page.evaluate(
    "(() => { const ids = [...document.querySelectorAll('[id]')].map((el) => el.id); const refs = [...document.querySelectorAll('main [data-narration=skip] :is([for], [aria-describedby], [aria-labelledby])')].flatMap((el) => ['for', 'aria-describedby', 'aria-labelledby'].flatMap((name) => (el.getAttribute(name) || '').split(' ').filter(Boolean))); return { duplicates: ids.length - new Set(ids).size, orphans: refs.filter((id) => !document.getElementById(id)).length }; })()",
  ) as Promise<{ duplicates: number; orphans: number }>;

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 16.1 to 16.8 next links have the right name, href, and destination, and 16.8 leads to 17.1`, async ({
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

  test(`${locale}: the menu lists the eight chapter 16 pages, marks the current one, and title and lang match`, async ({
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
      await expect(nav.getByRole('link', { name: /^16\./ })).toHaveCount(pages.length);
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
    }
  });
}

for (const entry of pages) {
  test(`${entry.id}: ids are unique, references reach elements, and every text field has a name`, async ({
    page,
  }) => {
    await page.goto(url(entry.id));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
    expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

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
    // 마지막 컨트롤이 초점을 받으면 표시를 남긴다. 닫힌 dialog 안의 컨트롤은 그려지지 않아 빠진다.
    const total = (await page.evaluate(
      "(() => { const all = [...document.querySelectorAll('main a[href], main button, main input, main select, main textarea, main summary, main [tabindex]:not([tabindex=\\\"-1\\\"])')].filter((el) => !el.closest('[inert]') && !el.disabled && el.getClientRects().length); const last = all.at(-1); last.addEventListener('focus', () => { window.__reachedLast = true; }); all[0].focus(); return all.length; })()",
    )) as number;
    for (let i = 0; i < total * 2 + 20; i += 1) await page.keyboard.press(tabKey(browserName));
    expect(await page.evaluate('window.__reachedLast === true')).toBe(true);
  });
}

test('settings chosen on 16.1 stay on 16.4 and the portal window still opens', async ({ page }) => {
  await page.goto(url('jsx-dom-contract'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '라이트', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.getByRole('combobox', { name: '폰트' }).selectOption('serif');
  await page.getByRole('button', { name: '줄이기', exact: true }).click();

  await page.goto(url('portal-overlays'));
  const html = page.locator('html');
  await expect(html).toHaveClass(/light/);
  await expect(html).toHaveAttribute('data-font-size', 'lg');
  await expect(html).toHaveAttribute('data-font', 'serif');
  await expect(html).toHaveAttribute('data-motion', 'reduce');

  await press(page, button(page, 'S17 수정'), 'Enter');
  await expect(main(page).getByRole('dialog', { name: 'S17 좌석 수정' })).toBeVisible();
});

test('16.1 the composed buttons are real buttons with the right type, name, description, and form owner', async ({
  page,
}) => {
  await page.goto(url('jsx-dom-contract'));
  const form = main(page).getByRole('form', { name: 'S17 좌석 수정 (교육 예시)' });
  const save = form.getByRole('button', { name: 'S17 저장', exact: true });
  const step = form.getByRole('button', { name: '좌석 1 늘리기', exact: true });

  await expect(save).toHaveAttribute('type', 'submit');
  await expect(step).toHaveAttribute('type', 'button');
  await expect(save).toHaveAccessibleDescription('저장해도 실제로 보내지 않습니다.');
  await expect(field(page, 'S17 좌석')).toHaveAccessibleDescription('1 이상의 숫자로 적습니다.');
  expect(await save.evaluate("(el) => el.tagName + ' ' + (el.form === el.closest('form'))")).toBe(
    'BUTTON true',
  );
  // 버튼 안에 다른 대화형 요소가 없다.
  await expect(form.locator('button button, button a, button input')).toHaveCount(0);
  await expect(observedValue(page, '“S17 저장” 버튼의 type')).toHaveText('submit');
  await expect(observedValue(page, '“좌석 1 늘리기” 버튼의 type')).toHaveText('button');
  await expect(observedValue(page, '“S17 저장” 버튼의 폼 소유자')).toHaveText('이 폼');
});

test('16.1 one click, Enter, or Space does exactly one thing, and the helper button never submits', async ({
  page,
}) => {
  await page.goto(url('jsx-dom-contract'));
  const step = button(page, '좌석 1 늘리기');
  const save = button(page, 'S17 저장');
  const seats = field(page, 'S17 좌석');
  const steps = observedValue(page, '좌석 늘리기 실행 횟수');
  const saves = observedValue(page, '저장(확정) 횟수');
  const status = main(page)
    .getByRole('form', { name: 'S17 좌석 수정 (교육 예시)' })
    .getByRole('status');

  await step.click();
  await expect(steps).toHaveText('1');
  await expect(seats).toHaveValue('13');
  await press(page, step, 'Enter');
  await expect(steps).toHaveText('2');
  await press(page, step, 'Space');
  await expect(steps).toHaveText('3');
  await expect(seats).toHaveValue('15');
  await expect(saves).toHaveText('0');
  await expect(status).toHaveText('');

  await press(page, save, 'Enter');
  await expect(saves).toHaveText('1');
  await expect(status).toHaveText('좌석 15(으)로 저장했습니다. 실제로 보내지는 않았습니다.');
  await press(page, save, 'Space');
  await expect(saves).toHaveText('2');
  await save.click();
  await expect(saves).toHaveText('3');
  await expect(steps).toHaveText('3');
  await expect(observedValue(page, '저장된 좌석')).toHaveText('15');
});

test('16.1 an invalid value or a disabled save button confirms nothing, and recovery clears the error', async ({
  page,
}) => {
  await page.goto(url('jsx-dom-contract'));
  const save = button(page, 'S17 저장');
  const seats = field(page, 'S17 좌석');
  const saves = observedValue(page, '저장(확정) 횟수');

  await seats.fill('');
  await seats.press('Enter');
  await expect(saves).toHaveText('0');
  await expect(seats).toBeFocused();
  await expect(seats).toHaveAttribute('aria-invalid', 'true');
  await expect(seats).toHaveAccessibleDescription(
    '1 이상의 숫자로 적습니다. 좌석은 1 이상의 숫자로 적어 주세요. 저장하지 않았습니다.',
  );
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

  // 마감: 제출 버튼이 disabled이면 입력 칸의 Enter도 폼을 제출하지 않는다.
  await seats.fill('20');
  await press(page, button(page, '마감 처리'), 'Enter');
  await expect(button(page, '마감 처리')).toHaveAttribute('aria-pressed', 'true');
  await expect(save).toBeDisabled();
  await expect(observedValue(page, '“S17 저장” 버튼의 disabled')).toHaveText('true');
  await seats.press('Enter');
  await expect(saves).toHaveText('0');

  await press(page, button(page, '마감 처리'), 'Enter');
  await expect(save).toBeEnabled();
  await seats.press('Enter');
  await expect(saves).toHaveText('1');
  await expect(seats).not.toHaveAttribute('aria-invalid', 'true');
  await expect(seats).toHaveAccessibleDescription('1 이상의 숫자로 적습니다.');
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });
});

test('16.2 each label reaches its own field, and reordering keeps the S17 draft under the S17 label', async ({
  page,
}) => {
  await page.goto(url('stable-ids'));
  const editors = main(page).getByRole('list', { name: '회차 좌석 편집기 (교육 예시)' });
  const fields = editors.getByRole('textbox');
  await expect(fields).toHaveCount(2);

  await editors
    .locator('label')
    .filter({ hasText: /^S18 좌석$/ })
    .click();
  await expect(field(page, 'S18 좌석')).toBeFocused();
  await editors
    .locator('label')
    .filter({ hasText: /^S17 좌석$/ })
    .click();
  await expect(field(page, 'S17 좌석')).toBeFocused();

  await field(page, 'S17 좌석').fill('15');
  await press(page, button(page, '순서 바꾸기'), 'Enter');
  await expect(fields.nth(0)).toHaveAccessibleName('S18 좌석');
  await expect(fields.nth(1)).toHaveAccessibleName('S17 좌석');
  await expect(fields.nth(1)).toHaveValue('15');
  await expect(fields.nth(0)).toHaveValue('12');
  await expect(button(page, '순서 바꾸기')).toBeFocused();
  // 라벨과 입력이 같은 편집기 안에 있다.
  expect(
    await editors
      .locator('label')
      .evaluateAll(
        '(labels) => labels.every((label) => label.control !== null && label.closest("li") === label.control.closest("li"))',
      ),
  ).toBe(true);
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });
});

test('16.2 an error stays on its own field through adding, removing, and fixing, with no duplicate or orphan ids', async ({
  page,
}) => {
  await page.goto(url('stable-ids'));
  const editors = main(page).getByRole('list', { name: '회차 좌석 편집기 (교육 예시)' });
  const s17 = field(page, 'S17 좌석');
  const s18 = field(page, 'S18 좌석');
  const hint = '1 이상의 숫자로 적습니다.';
  const withError = `${hint} S18 좌석: 1 이상의 숫자로 적어 주세요.`;

  await press(page, button(page, '순서 바꾸기'), 'Enter');
  await s18.fill('');
  await expect(s18).toHaveAttribute('aria-invalid', 'true');
  await expect(s18).toHaveAccessibleDescription(withError);
  await expect(s17).not.toHaveAttribute('aria-invalid', 'true');
  await expect(s17).toHaveAccessibleDescription(hint);
  await expect(observedValue(page, '오류가 표시된 입력')).toHaveText('S18 좌석');

  // 같은 회차의 편집기를 하나 더: 이름과 관계가 서로 구별된다.
  await press(page, button(page, 'S17 편집기 하나 더'), 'Enter');
  await expect(editors.getByRole('textbox')).toHaveCount(3);
  const copy = field(page, 'S17 좌석 (편집기 2)');
  await expect(copy).toHaveAccessibleDescription(hint);
  await copy.fill('30');
  await expect(s17).toHaveValue('12');
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });
  await expect(observedValue(page, '예제 안에서 겹치는 id')).toHaveText('0');
  await expect(observedValue(page, '없는 요소를 가리키는 for · aria-describedby')).toHaveText('0');

  // 가운데 편집기를 지운다: 오류는 S18에 남고 초점은 다음 편집기의 입력으로 간다.
  await press(page, button(page, 'S17 좌석 편집기 지우기'), 'Enter');
  await expect(editors.getByRole('textbox')).toHaveCount(2);
  await expect(copy).toBeFocused();
  await expect(copy).toHaveValue('30');
  await expect(copy).not.toHaveAttribute('aria-invalid', 'true');
  await expect(s18).toHaveAccessibleDescription(withError);
  await expect(editors.getByText('1 이상의 숫자로 적어 주세요.')).toHaveCount(1);
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

  await s18.fill('20');
  await expect(s18).not.toHaveAttribute('aria-invalid', 'true');
  await expect(s18).toHaveAccessibleDescription(hint);
  await expect(editors.getByText('1 이상의 숫자로 적어 주세요.')).toHaveCount(0);
  await expect(observedValue(page, '오류가 표시된 입력')).toHaveText('없음');

  // 마지막 편집기까지 지우면 초점은 추가 버튼으로 간다.
  await press(page, button(page, 'S17 좌석 (편집기 2) 편집기 지우기'), 'Enter');
  await expect(s18).toBeFocused();
  await press(page, button(page, 'S18 좌석 편집기 지우기'), 'Enter');
  await expect(button(page, 'S17 편집기 하나 더')).toBeFocused();
  await expect(editors.getByRole('textbox')).toHaveCount(0);
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });
});

test('16.2 the English page keeps the same relationships with its own names', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('stable-ids'));
  const s18 = field(page, 'S18 seats');
  await s18.fill('');
  await expect(s18).toHaveAccessibleDescription(
    'Write a number of 1 or more. S18 seats: write a number of 1 or more.',
  );
  await press(page, button(page, 'One more S17 editor'), 'Enter');
  await expect(field(page, 'S17 seats (editor 2)')).toHaveAccessibleDescription(
    'Write a number of 1 or more.',
  );
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });
});

test('16.3 reversing by the button keeps the S17 draft on the S17 row and leaves focus on the button', async ({
  page,
}) => {
  await page.goto(url('focus-lifetime'));
  const rows = main(page).getByRole('list', { name: '회차 메모 (교육 예시)' });
  const fields = rows.getByRole('textbox');
  const reverse = button(page, '순서 뒤집기');

  await field(page, 'S17 메모').fill('접근성 점검');
  await press(page, reverse, 'Enter');
  await expect(fields.nth(0)).toHaveAccessibleName('S19 메모');
  await expect(fields.nth(2)).toHaveAccessibleName('S17 메모');
  await expect(fields.nth(2)).toHaveValue('접근성 점검');
  await expect(fields.nth(0)).toHaveValue('');
  await expect(reverse).toBeFocused();
  await expect(observedValue(page, '목록의 DOM 순서')).toHaveText('S19, S18, S17');
  await expect(observedValue(page, '마지막 초점 처리')).toHaveText(
    '초점이 목록의 입력 밖에 있어 옮기지 않음',
  );
});

test('16.3 an update that arrives while typing keeps the value, selection range, and focus of the S17 note', async ({
  page,
}) => {
  await page.goto(url('focus-lifetime'));
  const memo = field(page, 'S17 메모');
  await memo.fill('abcdef');
  await press(page, button(page, '1.5초 뒤 순서 뒤집기'), 'Enter');
  await memo.focus();
  await memo.evaluate('(el) => el.setSelectionRange(2, 4)');

  // 타이머가 끝나 순서가 뒤집힐 때까지 기다린다.
  await expect(observedValue(page, '순서를 뒤집은 횟수')).toHaveText('1');
  await expect(observedValue(page, '목록의 DOM 순서')).toHaveText('S19, S18, S17');
  await expect(memo).toBeFocused();
  await expect(memo).toHaveValue('abcdef');
  expect(await memo.evaluate('(el) => [el.selectionStart, el.selectionEnd]')).toEqual([2, 4]);
  // 브라우저가 초점을 지켰는지, 놓쳐서 페이지가 되돌렸는지는 환경마다 다를 수 있다.
  await expect(observedValue(page, '마지막 초점 처리')).toHaveText(
    /^(갱신 뒤에도 같은 입력에 초점이 남음|갱신 중 놓친 초점을 같은 입력으로 되돌림)$/,
  );
});

test('16.3 a late update does not pull focus into a field when the user stayed elsewhere', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto(url('focus-lifetime'));
  const later = button(page, '1.5초 뒤 순서 뒤집기');
  await press(page, later, 'Enter');
  await page.clock.runFor(1_000);
  await expect(observedValue(page, '순서를 뒤집은 횟수')).toHaveText('0');
  // 다시 누르면 앞의 타이머를 정리하고 새로 센다.
  await press(page, later, 'Enter');
  await page.clock.runFor(1_000);
  await expect(observedValue(page, '순서를 뒤집은 횟수')).toHaveText('0');
  await page.clock.runFor(600);
  await expect(observedValue(page, '순서를 뒤집은 횟수')).toHaveText('1');
  await expect(later).toBeFocused();
  await expect(observedValue(page, '마지막 초점 처리')).toHaveText(
    '초점이 목록의 입력 밖에 있어 옮기지 않음',
  );
  // 두 번 눌러도 타이머는 하나다. 시간이 더 흘러도 두 번째 뒤집기가 오지 않는다.
  await page.clock.runFor(5_000);
  await expect(observedValue(page, '순서를 뒤집은 횟수')).toHaveText('1');
});

test('16.3 removing the row being edited moves focus next, then previous, then to the add button', async ({
  page,
}) => {
  await page.goto(url('focus-lifetime'));
  const rows = main(page).getByRole('list', { name: '회차 메모 (교육 예시)' });
  const outcome = observedValue(page, '마지막 초점 처리');
  const status = main(page)
    .getByRole('status')
    .filter({ hasText: /행을 지웠습니다/ });
  await field(page, 'S18 메모').fill('남는 글');

  await press(page, button(page, 'S17 행 지우기'), 'Enter');
  await expect(field(page, 'S18 메모')).toBeFocused();
  await expect(field(page, 'S18 메모')).toHaveValue('남는 글');
  await expect(outcome).toHaveText('지운 행의 다음 행 입력으로 옮김');
  await expect(status).toHaveText('S17 행을 지웠습니다.');
  await expect(observedValue(page, 'S17 메모의 값')).toHaveText('(행이 없음)');

  await press(page, button(page, 'S19 행 지우기'), 'Enter');
  await expect(field(page, 'S18 메모')).toBeFocused();
  await expect(outcome).toHaveText('지운 행의 이전 행 입력으로 옮김');

  await press(page, button(page, 'S18 행 지우기'), 'Enter');
  const add = button(page, '회차 추가');
  await expect(add).toBeFocused();
  await expect(outcome).toHaveText('행이 없어 “회차 추가” 버튼으로 옮김');
  await expect(rows.getByRole('textbox')).toHaveCount(0);

  // 다시 만든 행은 새 요소라 이전 값이 없다. 초점은 누른 버튼에 남는다.
  await page.keyboard.press('Enter');
  await expect(rows.getByRole('textbox')).toHaveCount(1);
  await expect(field(page, 'S17 메모')).toHaveValue('');
  await expect(add).toBeFocused();
});

test('16.3 switching the edit target resets the draft on purpose, and the cleared draft can be restored', async ({
  page,
}) => {
  await page.goto(url('focus-lifetime'));
  const restore = button(page, '비운 초안 되돌리기');
  const status = main(page).getByRole('status').filter({ hasText: /초안/ });
  await field(page, 'S17 메모').fill('목록의 글');
  await expect(restore).toHaveAttribute('aria-disabled', 'true');

  await field(page, 'S17 설명').fill('입문자용');
  await press(page, button(page, 'S18 설명 편집'), 'Enter');
  await expect(field(page, 'S17 설명')).toHaveCount(0);
  await expect(field(page, 'S18 설명')).toHaveValue('');
  await expect(button(page, 'S18 설명 편집')).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, 'S18 설명 편집')).toBeFocused();
  await expect(status).toHaveText('S17 설명 초안을 비웠습니다. 되돌릴 수 있습니다.');
  await expect(observedValue(page, '비운 초안')).toHaveText('S17: 입문자용');

  await press(page, restore, 'Enter');
  await expect(field(page, 'S17 설명')).toHaveValue('입문자용');
  await expect(restore).toBeFocused();
  await expect(restore).toHaveAttribute('aria-disabled', 'true');
  await expect(status).toHaveText('S17 설명 초안을 되돌렸습니다.');
  // 목록의 초안은 설명 편집기의 초기화와 무관하다.
  await expect(field(page, 'S17 메모')).toHaveValue('목록의 글');
});

test('16.3 leaving while the timer is pending leaves no errors', async ({ page }) => {
  const errors = pageErrors(page);
  await page.clock.install();
  await page.goto(url('focus-lifetime'));
  await press(page, button(page, '1.5초 뒤 순서 뒤집기'), 'Enter');
  await page.getByRole('navigation', { name: nextNav.ko }).getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3].ko.h1);
  // 떠난 페이지의 타이머가 울렸을 시간을 넘긴다.
  await page.clock.runFor(5_000);
  expect(errors).toEqual([]);
});

test('16.4 the first HTML has the host but no dialog, and after mount one dialog sits in the host, outside the list area', async ({
  page,
}) => {
  const response = await page.request.get(url('portal-overlays'));
  const html = await response.text();
  expect(html).toContain('data-portal-host');
  expect(html).not.toContain('data-portal-dialog');

  await page.goto(url('portal-overlays'));
  const dialogs = page.locator('dialog[data-portal-dialog]');
  await expect(dialogs).toHaveCount(1);
  await expect(dialogs).toBeHidden();
  expect(
    await dialogs.evaluate(
      "(el) => [el.parentElement.hasAttribute('data-portal-host'), el.parentElement.previousElementSibling.contains(el), el.parentElement.closest('main') !== null]",
    ),
  ).toEqual([true, false, true]);
  await expect(observedValue(page, 'Portal host')).toHaveText('준비됨');
  await expect(observedValue(page, 'dialog의 DOM 부모가 Portal host인지')).toHaveText('예');
  await expect(
    observedValue(page, '목록 영역(React 부모)이 DOM에서 dialog를 포함하는지'),
  ).toHaveText('아니요');
  await expect(observedValue(page, '문서에 있는 이 예제의 dialog 수')).toHaveText('1');
});

test('16.4 the window opens as a named modal with focus in the field, and Escape returns to the opening button', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('portal-overlays'));
  const edit = button(page, 'S17 수정');
  const dialog = main(page).getByRole('dialog', { name: 'S17 좌석 수정' });

  await press(page, edit, 'Enter');
  await expect(dialog).toBeVisible();
  await expect(field(page, 'S17 좌석')).toBeFocused();
  await expect(field(page, 'S17 좌석')).toHaveValue('12');
  await expect(field(page, 'S17 좌석')).toHaveAccessibleDescription('1 이상의 숫자로 적습니다.');
  expect(await dialog.evaluate("(el) => el.matches(':modal')")).toBe(true);
  await expect(observedValue(page, 'dialog의 open / :modal')).toHaveText('true / true');
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

  // 열린 동안 다른 “수정”이 코드로 눌려도 창은 하나이고 대상이 바뀌지 않는다.
  await page.evaluate("[...document.querySelectorAll('main li[data-session] button')][1].click()");
  await expect(dialog).toBeVisible();
  await expect(page.locator('dialog[data-portal-dialog]')).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(edit).toBeFocused();
  await expect(observedValue(page, '마지막으로 닫힌 이유')).toHaveText('Escape');
  await expect(observedValue(page, '저장 실행 횟수')).toHaveText('0');
  await expect(observedValue(page, '초점 복귀')).toHaveText(
    /^(브라우저가|페이지가) 호출한 버튼으로 되돌림$/,
  );
  await expect(observedValue(page, 'dialog의 open / :modal')).toHaveText('false / false');

  // 닫자마자 다시 열어도 같은 창 하나가 열린다.
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await expect(field(page, 'S17 좌석')).toBeFocused();
  await expect(page.locator('dialog[data-portal-dialog]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('16.4 saving runs once although the submit also reaches the React parent, and invalid input keeps the window open', async ({
  page,
}) => {
  await page.goto(url('portal-overlays'));
  const edit = button(page, 'S17 수정');
  const dialog = main(page).getByRole('dialog', { name: 'S17 좌석 수정' });
  const seats = field(page, 'S17 좌석');
  const saves = observedValue(page, '저장 실행 횟수');
  const rows = main(page).getByRole('list', { name: '회차 목록 (교육 예시)' });

  await press(page, edit, 'Enter');
  await seats.fill('15');
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(saves).toHaveText('1');
  await expect(observedValue(page, '목록 영역까지 올라온 React submit 횟수')).toHaveText('1');
  await expect(rows.getByRole('listitem').first()).toContainText('S17 · 좌석 15');
  await expect(edit).toBeFocused();
  await expect(observedValue(page, '마지막으로 닫힌 이유')).toHaveText('저장');
  await expect(
    main(page)
      .getByRole('status')
      .filter({ hasText: /저장했습니다/ }),
  ).toHaveText('S17의 좌석을 15(으)로 저장했습니다.');

  // 유효하지 않은 값: 창이 열린 채 오류가 입력에 연결되고 저장되지 않는다.
  await page.keyboard.press('Enter');
  await expect(seats).toHaveValue('15');
  await seats.fill('');
  await button(page, '저장').click();
  await expect(dialog).toBeVisible();
  await expect(seats).toBeFocused();
  await expect(seats).toHaveAttribute('aria-invalid', 'true');
  await expect(seats).toHaveAccessibleDescription(
    '1 이상의 숫자로 적습니다. 좌석은 1 이상의 숫자로 적어 주세요. 저장하지 않았습니다.',
  );
  await expect(saves).toHaveText('1');
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

  await button(page, '취소').click();
  await expect(dialog).toBeHidden();
  await expect(edit).toBeFocused();
  await expect(observedValue(page, '마지막으로 닫힌 이유')).toHaveText('취소 버튼');
  await expect(rows.getByRole('listitem').first()).toContainText('S17 · 좌석 15');

  // 다시 열면 오류는 남아 있지 않다.
  await page.keyboard.press('Enter');
  await expect(seats).not.toHaveAttribute('aria-invalid', 'true');
  await button(page, '닫기').click();
  await expect(edit).toBeFocused();
  await expect(observedValue(page, '마지막으로 닫힌 이유')).toHaveText('닫기 버튼');
  await expect(saves).toHaveText('1');
});

test('16.4 deleting the session whose button opened the window moves focus to a neighbor, then to the add button', async ({
  page,
}) => {
  await page.goto(url('portal-overlays'));
  const rows = main(page).getByRole('list', { name: '회차 목록 (교육 예시)' });
  const returned = observedValue(page, '초점 복귀');

  await press(page, button(page, 'S18 수정'), 'Enter');
  await expect(main(page).getByRole('dialog', { name: 'S18 좌석 수정' })).toBeVisible();
  await button(page, '이 회차 삭제').click();
  await expect(rows.getByRole('listitem')).toHaveCount(2);
  await expect(button(page, 'S19 수정')).toBeFocused();
  await expect(returned).toHaveText('호출한 버튼이 사라져 이웃 회차의 버튼으로 옮김');
  await expect(observedValue(page, '저장 실행 횟수')).toHaveText('0');

  await page.keyboard.press('Enter');
  await button(page, '이 회차 삭제').click();
  await expect(button(page, 'S17 수정')).toBeFocused();

  await page.keyboard.press('Enter');
  await button(page, '이 회차 삭제').click();
  const add = button(page, '회차 추가');
  await expect(add).toBeFocused();
  await expect(returned).toHaveText('회차가 없어 “회차 추가” 버튼으로 옮김');
  await expect(rows.getByRole('listitem')).toHaveCount(0);

  await page.keyboard.press('Enter');
  await expect(rows.getByRole('listitem')).toHaveCount(1);
  await expect(add).toBeFocused();
  await expect(page.locator('dialog[data-portal-dialog]')).toHaveCount(1);
});

test('16.4 the English window has its own name and returns the same way', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('portal-overlays'));
  const edit = button(page, 'Edit S17');
  await press(page, edit, 'Enter');
  await expect(main(page).getByRole('dialog', { name: 'Edit S17 seats' })).toBeVisible();
  await expect(field(page, 'S17 seats')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(edit).toBeFocused();
  await expect(observedValue(page, 'Why it last closed')).toHaveText('Escape');
});

test('16.4 leaving with the window open and coming back leaves no errors and one working dialog', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('focus-lifetime'));
  await page.getByRole('navigation', { name: nextNav.ko }).getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3].ko.h1);

  await press(page, button(page, 'S17 수정'), 'Enter');
  await expect(main(page).getByRole('dialog', { name: 'S17 좌석 수정' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[2].ko.h1);
  await expect(page.locator('dialog[data-portal-dialog]')).toHaveCount(0);

  await page.goForward();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3].ko.h1);
  await expect(page.locator('dialog[data-portal-dialog]')).toHaveCount(1);
  await press(page, button(page, 'S17 수정'), 'Enter');
  await expect(field(page, 'S17 좌석')).toBeFocused();
  expect(errors).toEqual([]);
});

test('16.4 the comparison table and the not-checked list for real assistive technology are in the page', async ({
  page,
}) => {
  await page.goto(url('portal-overlays'));
  const comparison = main(page).getByRole('table', {
    name: 'JSX에서 초점 복귀까지의 비교표 (교육용 모델)',
  });
  await expect(comparison.getByRole('row')).toHaveCount(6);
  await expect(comparison.getByRole('columnheader')).toHaveCount(5);
  const manual = main(page).getByRole('table', {
    name: '실제 보조기술로 따로 확인할 것 (미확인 목록)',
  });
  await expect(manual.getByRole('row')).toHaveCount(9);
  await expect(manual.getByRole('cell', { name: '미확인', exact: true })).toHaveCount(8);
});

test('16.8 has one next-page link, and it leads to 17.1', async ({ page }) => {
  await page.goto(url('optimistic-recovery'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[7].ko.h1);
  const next = page.getByRole('navigation', { name: nextNav.ko }).getByRole('link');
  await expect(next).toHaveCount(1);
  await expect(next).toHaveAccessibleName(escaped(afterChapter.ko.label));
  await expect(next).toHaveAttribute('href', url(afterChapter.id));
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${url(afterChapter.id)}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(afterChapter.ko.h1);
});

/** 엔진마다 다를 수 있는 값을 결과에 남긴다. 단언이 아니라 관찰 기록이다. */
const observe = async (page: Page, label: string) => {
  const value = await page.evaluate(
    "(() => { const main = document.querySelector('#main-content'); const el = document.activeElement; const h1 = document.querySelector('h1')?.getBoundingClientRect(); return JSON.stringify({ active: el ? el.tagName + ' ' + (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40) : null, mainScrollTop: main ? main.scrollTop : null, windowScrollY: window.scrollY, h1Top: h1 ? Math.round(h1.top) : null }); })()",
  );
  test.info().annotations.push({ type: 'observation', description: `${label}: ${value}` });
};

/** hydration 불일치는 pageerror가 아니라 콘솔 오류로 나올 수 있어 함께 모은다. */
const hydrationProblems = (page: Page) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
      problems.push(message.text());
  });
  return problems;
};

const link = (page: Page, name: string) => main(page).getByRole('link', { name, exact: true });
const region = (page: Page, name: string) => main(page).getByRole('region', { name, exact: true });

for (const entry of pages) {
  test(`${entry.id}: a direct visit leaves no hydration warning or page error`, async ({
    page,
  }) => {
    const problems = hydrationProblems(page);
    await page.goto(url(entry.id));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
    await page.getByRole('button', { name: '설정', exact: true }).click();
    await expect(page.getByRole('button', { name: '라이트', exact: true })).toBeVisible();
    expect(problems).toEqual([]);
  });
}

test('16.5 a filter link changes the query and results, keeps the title and focus, and marks the applied filter', async ({
  page,
}) => {
  await page.goto(url('route-transitions'));
  const title = `${pages[4].ko.h1} — A11y Lab`;
  const results = region(page, '필터 결과');
  await expect(results.getByRole('listitem')).toHaveCount(3);
  await expect(results.getByRole('status')).toHaveText('전체 회차 3개를 보여 줍니다.');

  const afternoon = link(page, '오후');
  await press(page, afternoon, 'Enter');
  await expect(page).toHaveURL(/\/accessibility\/route-transitions\?time=pm$/);
  await expect(results.getByRole('status')).toHaveText('오후 회차 2개를 보여 줍니다.');
  await expect(results.getByRole('listitem')).toHaveText([/^S18/, /^S19/]);
  await expect(afternoon).toHaveAttribute('aria-current', 'true');
  await expect(link(page, '전체')).not.toHaveAttribute('aria-current', 'true');
  await expect(afternoon).toBeFocused();
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[4].ko.h1);
});

test('16.5 an empty result, an unknown query, a reset, and quick changes all leave a usable list', async ({
  page,
}) => {
  await page.goto(url('route-transitions'));
  const results = region(page, '필터 결과');

  await link(page, '저녁').click();
  await expect(results.getByRole('status')).toHaveText('저녁 회차가 없습니다.');
  await expect(results.getByRole('listitem')).toHaveCount(0);
  await results.getByRole('link', { name: '전체 회차 보기', exact: true }).click();
  await expect(page).toHaveURL(/\/accessibility\/route-transitions$/);
  await expect(results.getByRole('listitem')).toHaveCount(3);

  await link(page, '오전').click();
  await link(page, '오후').click();
  await link(page, '오전').click();
  await expect(page).toHaveURL(/\?time=am$/);
  await expect(results.getByRole('status')).toHaveText('오전 회차 1개를 보여 줍니다.');
  await expect(results.getByRole('listitem')).toHaveText([/^S17/]);

  await page.goto(`${url('route-transitions')}?time=night`);
  await expect(results.getByRole('status')).toHaveText(
    '“night”은(는) 알 수 없는 필터입니다. 전체 회차 3개를 보여 줍니다.',
  );
  await expect(results.getByRole('listitem')).toHaveCount(3);
  await expect(link(page, '전체')).toHaveAttribute('aria-current', 'true');
});

test('16.5 the hash link keeps the query and brings the results into view', async ({ page }) => {
  await page.goto(`${url('route-transitions')}?time=pm`);
  await press(page, link(page, '결과 목록으로 가기'), 'Enter');
  await expect(page).toHaveURL(/\/accessibility\/route-transitions\?time=pm#session-results$/);
  await expect(region(page, '필터 결과')).toBeInViewport();
  await expect(region(page, '필터 결과').getByRole('listitem')).toHaveCount(2);
  await observe(page, '16.5 after the hash link');
});

test('16.5 to 16.6 by the next link, then real Back and Forward restore the query, results, and titles', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('route-transitions'));
  await link(page, '오후').click();
  await expect(page).toHaveURL(/\?time=pm$/);
  await observe(page, '16.5 before leaving');

  await page.getByRole('navigation', { name: nextNav.ko }).getByRole('link').click();
  await expect(page).toHaveURL(/\/accessibility\/router-defaults$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  await expect(page).toHaveTitle(`${pages[5].ko.h1} — A11y Lab`);
  await observe(page, '16.6 after the link transition');

  await page.goBack();
  await expect(page).toHaveURL(/\/accessibility\/route-transitions\?time=pm$/);
  await expect(page).toHaveTitle(`${pages[4].ko.h1} — A11y Lab`);
  const results = region(page, '필터 결과');
  await expect(results.getByRole('status')).toHaveText('오후 회차 2개를 보여 줍니다.');
  await expect(link(page, '오후')).toHaveAttribute('aria-current', 'true');
  await observe(page, '16.5 after Back');

  await page.goForward();
  await expect(page).toHaveURL(/\/accessibility\/router-defaults$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  await observe(page, '16.6 after Forward');
  expect(errors).toEqual([]);
});

test('16.5 the English filter has its own names and messages', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('route-transitions'));
  await main(page)
    .getByRole('navigation', { name: 'Session time filter (teaching example)' })
    .getByRole('link', { name: 'Afternoon', exact: true })
    .click();
  const results = region(page, 'Filter results');
  await expect(results.getByRole('status')).toHaveText('Afternoon: showing 2 of 3 sessions.');
  await link(page, 'Evening').click();
  await expect(results.getByRole('status')).toHaveText('Evening: there are no sessions.');
  await expect(results.getByRole('link', { name: 'Show all sessions', exact: true })).toBeVisible();
});

test('16.6 a direct visit and a link transition from 16.5 give the same address, title, and heading', async ({
  page,
}) => {
  const title = `${pages[5].ko.h1} — A11y Lab`;
  await page.goto(url('router-defaults'));
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  expect(await page.evaluate('window.scrollY')).toBe(0);
  await observe(page, '16.6 direct visit');

  await page.goto(url('route-transitions'));
  await expect(page).toHaveTitle(`${pages[4].ko.h1} — A11y Lab`);
  const next = page.getByRole('navigation', { name: nextNav.ko }).getByRole('link');
  await press(page, next, 'Enter');
  await expect(page).toHaveURL(/\/accessibility\/router-defaults$/);
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  expect(await page.evaluate('window.scrollY')).toBe(0);
  await observe(page, '16.6 link transition by keyboard');
});

test('16.6 the mobile menu returns focus on Escape and closes after moving to another page', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(url('route-transitions'));
  const opener = page.getByRole('button', { name: '메뉴 열기', exact: true });
  const panel = page.getByRole('dialog', { name: '메뉴', exact: true });
  await opener.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(opener).toBeFocused();

  await opener.click();
  await panel.getByRole('link', { name: pages[5].ko.label, exact: true }).click();
  await expect(page).toHaveURL(/\/accessibility\/router-defaults$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  await expect(panel).toHaveCount(0);
  await observe(page, '16.6 after the mobile menu move');
});

test('16.6 the evidence table separates docs, the installed version, observation, and product additions', async ({
  page,
}) => {
  await page.goto(url('router-defaults'));
  const evidence = main(page).getByRole('table', { name: '네 가지 근거로 나눈 라우터의 동작' });
  await expect(evidence.getByRole('columnheader')).toHaveText([
    '주제',
    'Next.js 문서의 설명',
    '설치된 v16.1.7의 구현',
    '직접 관찰할 것',
    '제품이 보완할 것',
  ]);
  await expect(evidence.getByRole('row')).toHaveCount(4);
  await expect(main(page).getByRole('table', { name: '두 방법의 기록표' })).toBeVisible();
});

test('16.7 the default request shows the result, and the note outside the boundary works', async ({
  page,
}) => {
  await page.goto(url('streaming-states'));
  const results = region(page, '회차 결과');
  await expect(results.getByRole('status')).toHaveText('회차 3개를 불러왔습니다.');
  await expect(results.getByRole('listitem')).toHaveText([
    'S17 · 좌석 15',
    'S18 · 좌석 8',
    'S19 · 좌석 20',
  ]);
  await expect(link(page, '기본')).toHaveAttribute('aria-current', 'true');

  const note = field(page, '관찰 메모 (어디에도 저장되지 않음)');
  await note.fill('관찰 중');
  await expect(main(page).getByText('메모 글자 수: 4', { exact: true })).toBeVisible();
});

test('16.7 a delayed result arrives without taking the note or focus', async ({ page }) => {
  const problems = hydrationProblems(page);
  await page.goto(url('streaming-states'));
  const results = region(page, '회차 결과');
  const note = field(page, '관찰 메모 (어디에도 저장되지 않음)');
  await note.fill('관찰');

  await press(page, link(page, '지연'), 'Enter');
  await note.focus();
  await page.keyboard.type(' 중');
  const sawFallback = await results
    .getByText('회차를 불러오는 중입니다.', { exact: true })
    .isVisible();
  test.info().annotations.push({
    type: 'observation',
    description: `16.7 waiting text seen while delayed: ${sawFallback}`,
  });

  await expect(page).toHaveURL(/\/accessibility\/streaming-states\?result=slow$/);
  await expect(results.getByRole('status')).toHaveText('회차 3개를 불러왔습니다.');
  await expect(results.getByRole('listitem')).toHaveCount(3);
  await expect(link(page, '지연')).toHaveAttribute('aria-current', 'true');
  await expect(note).toHaveValue('관찰 중');
  await expect(note).toBeFocused();
  await expect(main(page).getByText('메모 글자 수: 4', { exact: true })).toBeVisible();
  expect(problems).toEqual([]);
});

test('16.7 an empty result and an expected failure stay in the page with a way back', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('streaming-states'));
  const results = region(page, '회차 결과');

  await link(page, '결과 없음').click();
  await expect(page).toHaveURL(/\?result=empty$/);
  await expect(results.getByRole('status')).toHaveText('조건에 맞는 회차가 없습니다.');
  await expect(results.getByRole('listitem')).toHaveCount(0);
  await press(page, results.getByRole('link', { name: '기본 결과 보기', exact: true }), 'Enter');
  await expect(page).toHaveURL(/\/accessibility\/streaming-states#stream-results$/);
  await expect(results.getByRole('listitem')).toHaveCount(3);
  await observe(page, '16.7 after the default-result link');

  await link(page, '예상한 실패').click();
  await expect(results.getByRole('status')).toHaveText(
    '회차를 불러오지 못했습니다. 교육용으로 만든 실패입니다.',
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[6].ko.h1);
  await press(page, results.getByRole('link', { name: '다시 시도', exact: true }), 'Enter');
  await expect(results.getByRole('status')).toHaveText('회차 3개를 불러왔습니다.');
  await expect(results.getByRole('link', { name: '다시 시도', exact: true })).toHaveCount(0);
  await observe(page, '16.7 after retry');
  expect(errors).toEqual([]);
});

test('16.7 a later choice wins over a delayed one, leaving while delayed is safe, and unknown queries fall back', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('streaming-states'));
  const results = region(page, '회차 결과');

  await link(page, '지연').click();
  await link(page, '결과 없음').click();
  await expect(page).toHaveURL(/\?result=empty$/);
  await expect(results.getByRole('status')).toHaveText('조건에 맞는 회차가 없습니다.');

  await link(page, '지연').click();
  await page
    .getByRole('navigation', { name: menu.ko })
    .getByRole('link', { name: pages[7].ko.label, exact: true })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[7].ko.h1);
  await expect(page).toHaveURL(/\/accessibility\/optimistic-recovery$/);

  await page.goto(`${url('streaming-states')}?result=boom`);
  await expect(results.getByRole('status')).toHaveText('회차 3개를 불러왔습니다.');
  await expect(link(page, '기본')).toHaveAttribute('aria-current', 'true');
  expect(errors).toEqual([]);
});

test('16.7 the English example has its own waiting, empty, and failure texts', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(`${url('streaming-states')}?result=error`);
  const results = region(page, 'Session results');
  await expect(results.getByRole('status')).toHaveText(
    'Could not load the sessions. This failure is made for teaching.',
  );
  await results.getByRole('link', { name: 'Try again', exact: true }).click();
  await expect(results.getByRole('status')).toHaveText('Loaded 3 sessions.');
  await expect(results.getByRole('listitem')).toHaveText([
    'S17 · 15 seats',
    'S18 · 8 seats',
    'S19 · 20 seats',
  ]);
});

const seats = (page: Page) => field(page, 'S17 좌석 수');
const save = async (page: Page, value: string) => {
  await seats(page).fill(value);
  await seats(page).press('Enter');
};
const form = (page: Page) => main(page).getByRole('form', { name: 'S17 좌석 저장 (교육 예시)' });
const notice = (page: Page) => form(page).getByRole('status');
const control = (page: Page) => region(page, '교육용 응답 제어 (모의 서버)');

test('16.8 a late failure of an older request leaves the confirmed 20, the note, and focus alone', async ({
  page,
}) => {
  await page.goto(url('optimistic-recovery'));
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(seats(page)).toHaveValue('15');

  await save(page, '18');
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('18');
  await expect(main(page).getByText('표시 중: 좌석 18 (저장 중 · 확정값 15)')).toBeVisible();
  await expect(observedValue(page, '화면이 기다리는 요청')).toHaveText('요청 A (좌석 18)');

  await save(page, '20');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('20');
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('2');
  await expect(control(page).getByRole('listitem')).toHaveCount(2);

  await press(page, button(page, '요청 B 성공'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('20');
  await expect(notice(page)).toHaveText('좌석 20(으)로 확정했습니다.');
  await expect(main(page).getByText('표시 중: 좌석 20 (확정)')).toBeVisible();
  await expect(button(page, '요청 A 성공')).toBeFocused();

  const memo = field(page, 'S17 메모 (저장하지 않음)');
  await memo.fill('오후에 다시 확인');
  await memo.focus();
  await button(page, '요청 A 실패').dispatchEvent('click');
  await expect(observedValue(page, '마지막 응답 처리')).toHaveText(
    '요청 A 실패: 무시함 (무효가 된 요청)',
  );
  await expect(observedValue(page, '확정값')).toHaveText('20');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('20');
  await expect(observedValue(page, '오류')).toHaveText('없음');
  await expect(form(page).getByRole('alert')).toHaveText('');
  await expect(notice(page)).toHaveText('좌석 20(으)로 확정했습니다.');
  await expect(seats(page)).toHaveValue('20');
  await expect(memo).toHaveValue('오후에 다시 확인');
  await expect(memo).toBeFocused();
  await expect(control(page).getByRole('listitem')).toHaveCount(0);
});

test('16.8 a failed save goes back to the confirmed value, keeps the newer draft, and one retry confirms 22', async ({
  page,
}) => {
  await page.goto(url('optimistic-recovery'));
  await save(page, '20');
  await press(page, button(page, '요청 A 성공'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('20');
  await expect(control(page)).toBeFocused();

  await save(page, '22');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('22');
  await seats(page).fill('23');
  await press(page, button(page, '요청 B 실패'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('20');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('20');
  await expect(observedValue(page, '오류')).toHaveText('좌석 22 저장 실패');
  await expect(seats(page)).toHaveValue('23');
  await expect(seats(page)).toHaveAccessibleDescription(/좌석 22 저장에 실패했습니다/);
  await expect(seats(page)).not.toHaveAttribute('aria-invalid', 'true');
  await expect(control(page)).toBeFocused();
  expect(await brokenRelations(page)).toEqual({ duplicates: 0, orphans: 0 });

  await press(page, button(page, '좌석 22 다시 시도'), 'Enter');
  await expect(observedValue(page, '화면이 기다리는 요청')).toHaveText('요청 C (좌석 22)');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('22');
  await expect(observedValue(page, '오류')).toHaveText('없음');
  await expect(button(page, '좌석 22 다시 시도')).toHaveCount(0);
  await expect(seats(page)).toBeFocused();
  await expect(seats(page)).toHaveValue('23');
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('3');

  await press(page, button(page, '요청 C 성공'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('22');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('22');
  await expect(notice(page)).toHaveText('좌석 22(으)로 확정했습니다.');
  await expect(main(page).getByText('좌석 22(으)로 확정했습니다.', { exact: true })).toHaveCount(1);
  await expect(control(page).getByRole('button')).toHaveCount(0);
  await expect(control(page)).toBeFocused();
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('3');
});

test('16.8 invalid values send nothing, a repeated value sends once, and a different value sends again', async ({
  page,
}) => {
  await page.goto(url('optimistic-recovery'));
  for (const value of ['', 'abc', '0']) {
    await save(page, value);
    await expect(observedValue(page, '오류')).toHaveText('잘못된 값');
    await expect(seats(page)).toHaveAttribute('aria-invalid', 'true');
    await expect(seats(page)).toHaveAccessibleDescription(/좌석은 1 이상의 숫자로 적어 주세요/);
  }
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('0');
  await expect(control(page).getByRole('button')).toHaveCount(0);

  await save(page, '15');
  await expect(notice(page)).toHaveText(
    '좌석 15은(는) 이미 확정된 값입니다. 요청을 보내지 않았습니다.',
  );
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('0');

  await save(page, '18');
  await seats(page).press('Enter');
  await expect(notice(page)).toHaveText(
    '좌석 18 요청을 이미 기다리는 중입니다. 새 요청을 보내지 않았습니다.',
  );
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('1');
  await expect(seats(page)).not.toHaveAttribute('aria-invalid', 'true');

  await save(page, '19');
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('2');
  await expect(observedValue(page, '화면이 기다리는 요청')).toHaveText('요청 B (좌석 19)');
});

test('16.8 an old success, a result after cancel, and a result after reset are all ignored', async ({
  page,
}) => {
  await page.goto(url('optimistic-recovery'));
  await save(page, '18');
  await save(page, '19');
  await press(page, button(page, '요청 A 성공'), 'Enter');
  await expect(observedValue(page, '마지막 응답 처리')).toHaveText(
    '요청 A 성공: 무시함 (무효가 된 요청)',
  );
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('19');
  await expect(button(page, '요청 B 성공')).toBeFocused();

  await press(page, button(page, '기다리는 요청 취소'), 'Enter');
  await expect(notice(page)).toHaveText(
    '기다리던 요청을 무효로 했습니다. 서버에 이미 도착한 저장이 철회되는 것은 아닙니다.',
  );
  await expect(observedValue(page, '표시 중인 값')).toHaveText('15');
  await expect(seats(page)).toBeFocused();
  await expect(seats(page)).toHaveValue('19');
  await expect(button(page, '기다리는 요청 취소')).toHaveCount(0);
  await press(page, button(page, '요청 B 성공'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(observedValue(page, '마지막 응답 처리')).toHaveText(
    '요청 B 성공: 무시함 (무효가 된 요청)',
  );

  await save(page, '21');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('21');
  await press(page, button(page, '처음 상태로'), 'Enter');
  await expect(seats(page)).toHaveValue('15');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('15');
  await press(page, button(page, '요청 C 성공'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(seats(page)).toHaveValue('15');
  await expect(notice(page)).toHaveText('');
});

test('16.8 leaving with a request pending and coming back starts clean with no errors', async ({
  page,
}) => {
  const errors = pageErrors(page);
  await page.goto(url('streaming-states'));
  await page.getByRole('navigation', { name: nextNav.ko }).getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[7].ko.h1);
  await save(page, '24');
  await expect(observedValue(page, '표시 중인 값')).toHaveText('24');

  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[6].ko.h1);
  await page.goForward();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[7].ko.h1);
  await expect(observedValue(page, '확정값')).toHaveText('15');
  await expect(observedValue(page, '요청 세대 (보낸 요청 수)')).toHaveText('0');
  await expect(seats(page)).toHaveValue('15');
  expect(errors).toEqual([]);
});

test('16.8 the English form names requests and outcomes the same way', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('optimistic-recovery'));
  const englishSeats = field(page, 'S17 seat count');
  await englishSeats.fill('18');
  await englishSeats.press('Enter');
  await expect(main(page).getByText('Showing: 18 seats (saving · confirmed 15)')).toBeVisible();
  await press(page, button(page, 'Request A fails'), 'Enter');
  await expect(observedValue(page, 'Confirmed value')).toHaveText('15');
  await expect(englishSeats).toHaveAccessibleDescription(/Saving 18 seats failed/);
  await press(page, button(page, 'Try 18 seats again'), 'Enter');
  await expect(englishSeats).toBeFocused();
  await press(page, button(page, 'Request B succeeds'), 'Enter');
  await expect(
    main(page).getByRole('form', { name: 'Save S17 seats (teaching example)' }).getByRole('status'),
  ).toHaveText('Confirmed 18 seats.');
  await expect(region(page, 'Teaching response control (mock server)')).toBeFocused();
});

test('16.6 on a direct visit the first Tab lands on the skip link, and after it the next Tab is inside main', async ({
  page,
  browserName,
}) => {
  await page.goto(url('router-defaults'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[5].ko.h1);
  await page.keyboard.press(tabKey(browserName));
  await expect(page.getByRole('link', { name: '본문으로 건너뛰기', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press(tabKey(browserName));
  expect(
    await page.evaluate("document.querySelector('main').contains(document.activeElement)"),
  ).toBe(true);
});

/** 16.8 본문의 풀이표와 같은 고정 기대. 화면 코드에서 가져오지 않고 손으로 적는다. */
const s17Steps: {
  step: string;
  act: (page: Page) => Promise<void>;
  confirmed: string;
  displayed: string;
  draft: string;
  fault: string;
  generation: string;
}[] = [
  {
    step: 'start',
    act: async () => undefined,
    confirmed: '15',
    displayed: '15',
    draft: '15',
    fault: '없음',
    generation: '0',
  },
  {
    step: 'A 18',
    act: (page) => save(page, '18'),
    confirmed: '15',
    displayed: '18',
    draft: '18',
    fault: '없음',
    generation: '1',
  },
  {
    step: 'B 20',
    act: (page) => save(page, '20'),
    confirmed: '15',
    displayed: '20',
    draft: '20',
    fault: '없음',
    generation: '2',
  },
  {
    step: 'B succeeds',
    act: (page) => press(page, button(page, '요청 B 성공'), 'Enter'),
    confirmed: '20',
    displayed: '20',
    draft: '20',
    fault: '없음',
    generation: '2',
  },
  {
    step: 'A fails late',
    act: (page) => press(page, button(page, '요청 A 실패'), 'Enter'),
    confirmed: '20',
    displayed: '20',
    draft: '20',
    fault: '없음',
    generation: '2',
  },
  {
    step: 'C 22',
    act: (page) => save(page, '22'),
    confirmed: '20',
    displayed: '22',
    draft: '22',
    fault: '없음',
    generation: '3',
  },
  {
    step: 'C fails',
    act: (page) => press(page, button(page, '요청 C 실패'), 'Enter'),
    confirmed: '20',
    displayed: '20',
    draft: '22',
    fault: '좌석 22 저장 실패',
    generation: '3',
  },
  {
    step: 'retry 22 (D)',
    act: (page) => press(page, button(page, '좌석 22 다시 시도'), 'Enter'),
    confirmed: '20',
    displayed: '22',
    draft: '22',
    fault: '없음',
    generation: '4',
  },
  {
    step: 'D succeeds',
    act: (page) => press(page, button(page, '요청 D 성공'), 'Enter'),
    confirmed: '22',
    displayed: '22',
    draft: '22',
    fault: '없음',
    generation: '4',
  },
];

test('16.8 the fixed S17 table: 15, A 18, B 20 succeeds, A fails late, C 22 fails, one retry confirms 22', async ({
  page,
}) => {
  await page.goto(url('optimistic-recovery'));
  for (const row of s17Steps) {
    await row.act(page);
    await expect(observedValue(page, '확정값'), row.step).toHaveText(row.confirmed);
    await expect(observedValue(page, '표시 중인 값'), row.step).toHaveText(row.displayed);
    await expect(seats(page), row.step).toHaveValue(row.draft);
    await expect(observedValue(page, '오류'), row.step).toHaveText(row.fault);
    await expect(observedValue(page, '요청 세대 (보낸 요청 수)'), row.step).toHaveText(
      row.generation,
    );
  }
  await expect(notice(page)).toHaveText('좌석 22(으)로 확정했습니다.');
  await expect(control(page).getByRole('button')).toHaveCount(0);
});

test('16.8 Tab and reverse Tab move between the seat field and the save button in DOM order', async ({
  page,
  browserName,
}) => {
  await page.goto(url('optimistic-recovery'));
  await seats(page).focus();
  await page.keyboard.press(tabKey(browserName));
  await expect(button(page, 'S17 좌석 저장')).toBeFocused();
  await page.keyboard.press(`Shift+${tabKey(browserName)}`);
  await expect(seats(page)).toBeFocused();
});

test('16.8 in landscape with forced colors and large text the form still works, stays in view, and shows a focus outline', async ({
  page,
}) => {
  await page.goto(url('jsx-dom-contract'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.emulateMedia({ forcedColors: 'active' });
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(url('optimistic-recovery'));
  await expect(page.locator('html')).toHaveAttribute('data-font-size', 'lg');
  test.info().annotations.push({
    type: 'observation',
    description: `forced-colors media matches: ${await page.evaluate("matchMedia('(forced-colors: active)').matches")}`,
  });

  await seats(page).focus();
  await expect(seats(page)).toBeInViewport();
  expect(await page.evaluate('getComputedStyle(document.activeElement).outlineStyle')).not.toBe(
    'none',
  );
  await save(page, '18');
  await press(page, button(page, '요청 A 실패'), 'Enter');
  await expect(observedValue(page, '확정값')).toHaveText('15');
  const retry = button(page, '좌석 18 다시 시도');
  await retry.focus();
  await expect(retry).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(seats(page)).toBeFocused();
  await expect(seats(page)).toBeInViewport();
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});

test('16.4 in landscape the portal window opens with its field in view and Escape returns', async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(url('portal-overlays'));
  const edit = button(page, 'S17 수정');
  await press(page, edit, 'Enter');
  await expect(field(page, 'S17 좌석')).toBeFocused();
  await expect(field(page, 'S17 좌석')).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(edit).toBeFocused();
});
