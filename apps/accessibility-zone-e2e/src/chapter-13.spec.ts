import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 13장 다섯 페이지(13.1~13.5) 검사. 13.5는 14.1로 이어지고, 14장 자체는 chapter-14.spec.ts가 본다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 모달의 배경은 실제 좌표를 눌러 확인하고, 강제 클릭으로 우회하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'choosing-overlays',
    ko: {
      label: '13.1 Dialog · Popover · Tooltip 고르기',
      h1: 'Modal · Non-modal Dialog · Popover · Tooltip 선택하기',
    },
    en: {
      label: '13.1 Choosing dialog, popover, tooltip',
      h1: 'Choosing among modal and non-modal dialogs, popovers, and tooltips',
    },
  },
  {
    id: 'dialog-responsibilities',
    ko: {
      label: '13.2 네이티브 · 사용자 정의 Dialog',
      h1: '네이티브 dialog와 사용자 정의 Dialog의 책임 비교하기',
    },
    en: {
      label: '13.2 Native and custom dialogs',
      h1: 'Comparing the responsibilities of the native dialog and a custom dialog',
    },
  },
  {
    id: 'modal-dialog',
    ko: {
      label: '13.3 모달의 초점 · 닫기 · 복귀',
      h1: '모달의 이름 · 초기 포커스 · 배경 비활성화 · 닫기 · 복귀 구현하기',
    },
    en: {
      label: '13.3 Modal focus, closing, return',
      h1: 'Implementing a modal’s name, initial focus, background blocking, closing, and return',
    },
  },
  {
    id: 'tooltip-and-popover',
    ko: {
      label: '13.4 Tooltip과 Popover',
      h1: 'Tooltip · Popover의 트리거 · 유지 · 종료와 터치 대안 구현하기',
    },
    en: {
      label: '13.4 Tooltips and popovers',
      h1: 'Implementing triggers, persistence, dismissal, and touch alternatives for tooltips and popovers',
    },
  },
  {
    id: 'focus-return-paths',
    ko: {
      label: '13.5 중첩 · 삭제 · 지연 뒤 복귀',
      h1: '중첩 UI · 열기 요소 삭제 · 비동기 종료에서 복귀 경로 결정하기',
    },
    en: {
      label: '13.5 Return after nesting and removal',
      h1: 'Deciding the return path for nested UI, a removed opener, and asynchronous closing',
    },
  },
];

/** 13.5의 다음 페이지. 14장의 첫 페이지다. */
const afterChapter: Entry = {
  id: 'choosing-list-inputs',
  ko: {
    label: '14.1 Select · Listbox · Combobox 고르기',
    h1: '네이티브 Select · Listbox · Combobox의 선택 기준',
  },
  en: {
    label: '14.1 Choosing select, listbox, combobox',
    h1: 'Criteria for choosing among native select, listbox, and combobox',
  },
};

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const escaped = (text: string) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

/** 설정과 같은 경로(쿠키)로 언어를 정한다. 서버는 이 쿠키로 locale을 읽는다. */
const useLocale = (page: Page, locale: 'ko' | 'en') =>
  page.context().addCookies([{ name: 'locale', value: locale, url: 'http://localhost:4001' }]);

/** 셸의 모바일 메뉴도 dialog 역할이라, 대화상자 조회는 본문으로 좁힌다. */
const main = (page: Page) => page.getByRole('main');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const dialog = (page: Page, name: string) => main(page).getByRole('dialog', { name, exact: true });
const observedValue = (page: Page, label: string) =>
  page.locator(`dt:text-is("${label}") + dd`).first();

/** 키보드로 누른다. WebKit은 클릭으로 버튼에 초점을 주지 않으므로 초점을 먼저 준다. */
const press = async (page: Page, target: Locator, key: string) => {
  await target.focus();
  await page.keyboard.press(key);
};

/** 사용자가 그 자리를 실제로 누른다. 모달이 열려 있으면 브라우저가 배경으로 전달하지 않는다. */
const clickWhere = async (page: Page, target: Locator) => {
  const box = await target.boundingBox();
  if (!box) throw new Error('target has no box');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
};

/** Tab을 여러 번 눌러도 활성 요소가 열린 모달 밖의 문서 요소가 되지 않는다. */
const expectTabStaysInModal = async (page: Page, browserName: string) => {
  for (const key of [tabKey(browserName), `Shift+${tabKey(browserName)}`]) {
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press(key);
      expect(
        await page.evaluate(
          "document.activeElement === document.body || document.activeElement.closest('dialog:modal') !== null",
        ),
      ).toBe(true);
    }
  }
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 13.1 to 13.5 next links have the right name, href, and destination, and 13.5 continues to 14.1`, async ({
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

  test(`${locale}: the menu lists the five chapter 13 pages, marks the current one, and title and lang match`, async ({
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
      await expect(nav.getByRole('link', { name: /^13\./ })).toHaveCount(5);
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

    for (const textbox of await main(page).getByRole('textbox').all()) {
      await expect(textbox).toHaveAccessibleName(/\S/);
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

test('13.1 the decision table blocks the background only for the delete confirmation', async ({
  page,
}) => {
  await page.goto(url('choosing-overlays'));
  const table = main(page).getByRole('table', {
    name: '행사 신청 화면의 네 요구와 선택 (교육 예시)',
  });
  await expect(table.getByRole('row')).toHaveCount(5);
  await expect(table.getByRole('cell', { name: '모달', exact: true })).toHaveCount(1);
  await expect(table.getByRole('cell', { name: '모달 아님', exact: true })).toHaveCount(3);
});

test('13.2 show() leaves the background working and is not modal', async ({ page }) => {
  await page.goto(url('dialog-responsibilities'));
  const opener = button(page, 'show()로 메모 창 열기');
  const window = dialog(page, '메모 창 (교육 예시)');

  await expect(window).toBeHidden();
  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await expect(observedValue(page, 'show() 창의 open · :modal')).toHaveText('true · false');

  await button(page, '배경 버튼').click();
  await expect(main(page).getByText('배경 버튼을 누른 횟수: 1', { exact: true })).toBeVisible();

  await window.getByRole('button', { name: '닫기', exact: true }).click();
  await expect(window).toBeHidden();
  await expect(observedValue(page, 'show() 창의 open · :modal')).toHaveText('false · false');
  await expect(observedValue(page, '마지막으로 닫힌 방식')).toHaveText('닫기 버튼');
});

test('13.2 showModal() keeps Tab inside, ignores a press on the background, and Escape returns focus', async ({
  page,
  browserName,
}) => {
  await page.goto(url('dialog-responsibilities'));
  const opener = button(page, 'showModal()로 확인 창 열기');
  const window = dialog(page, '확인 창 (교육 예시)');

  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await expect(observedValue(page, 'showModal() 창의 open · :modal')).toHaveText('true · true');
  await expect(window.getByRole('button', { name: '닫기', exact: true })).toBeFocused();

  await expectTabStaysInModal(page, browserName);
  await clickWhere(page, button(page, '배경 버튼'));
  await expect(main(page).getByText('배경 버튼을 누른 횟수: 0', { exact: true })).toBeVisible();
  await expect(window).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(observedValue(page, '마지막으로 닫힌 방식')).toHaveText('닫기 요청 (Escape 등)');

  // 다시 열고 닫아도 같은 결과다.
  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await window.getByRole('button', { name: '닫기', exact: true }).click();
  await expect(window).toBeHidden();
  await expect(observedValue(page, '마지막으로 닫힌 방식')).toHaveText('닫기 버튼');
});

test('13.3 the name modal starts in the field, Escape keeps the value, and saving applies once', async ({
  page,
}) => {
  await page.goto(url('modal-dialog'));
  const opener = button(page, '이름 수정');
  const window = dialog(page, '이름 수정');
  const field = window.getByRole('textbox', { name: '신청자 이름', exact: true });
  const applicant = main(page).getByText(/^신청자 이름: /);

  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await expect(field).toBeFocused();
  await field.fill('박바다');
  await page.keyboard.press('Escape');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(applicant).toHaveText('신청자 이름: 김하늘');
  await expect(main(page).getByRole('status')).toHaveText('닫았습니다. 바뀐 것이 없습니다.');
  await expect(observedValue(page, '닫힌 방식')).toHaveText('Escape');

  await press(page, opener, 'Enter');
  await expect(field).toHaveValue('김하늘');
  await field.fill('박바다');
  await page.keyboard.press('Enter');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(applicant).toHaveText('신청자 이름: 박바다');
  await expect(main(page).getByRole('status')).toHaveText('이름을 “박바다”(으)로 저장했습니다.');
  await expect(observedValue(page, '저장을 반영한 횟수')).toHaveText('1');
  await expect(observedValue(page, '본문에 남은 inert 속성')).toHaveText('0개');
});

test('13.3 long guidance starts on the title without a description and keeps Tab inside', async ({
  page,
  browserName,
}) => {
  await page.goto(url('modal-dialog'));
  const opener = button(page, '참가 약관');
  const window = dialog(page, '참가 약관');

  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await expect(window.getByRole('heading', { name: '참가 약관', exact: true })).toBeFocused();
  await expect(window).not.toHaveAttribute('aria-describedby');
  await expect(window).not.toHaveAttribute('tabindex');

  await expectTabStaysInModal(page, browserName);
  await clickWhere(page, button(page, '배경 버튼'));
  await expect(observedValue(page, '배경 버튼을 누른 횟수')).toHaveText('0');

  await press(page, window.getByRole('button', { name: '닫기', exact: true }), 'Enter');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(observedValue(page, '닫힌 방식')).toHaveText('닫기 버튼');
});

test('13.3 the delete confirmation starts on cancel, is described, and Enter does not delete', async ({
  page,
}) => {
  await page.goto(url('modal-dialog'));
  const opener = button(page, '신청 삭제');
  const window = dialog(page, '신청 삭제');
  const status = main(page).getByRole('status');

  await press(page, opener, 'Enter');
  await expect(window).toBeVisible();
  await expect(window).toHaveAccessibleDescription(
    '김하늘 님의 신청을 삭제합니다. 되돌릴 수 없습니다.',
  );
  await expect(window.getByRole('button', { name: '취소', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(status).toHaveText('닫았습니다. 바뀐 것이 없습니다.');
  await expect(observedValue(page, '닫힌 방식')).toHaveText('취소');

  await press(page, opener, 'Enter');
  await press(page, window.getByRole('button', { name: '삭제', exact: true }), 'Enter');
  await expect(window).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(status).toHaveText('신청을 삭제했습니다. (모형)');
  await expect(observedValue(page, '닫힌 방식')).toHaveText('확인');
});

test('13.4 the tooltip describes its trigger, stays on hover, and does not reopen right after Escape', async ({
  page,
  browserName,
}) => {
  await page.goto(url('tooltip-and-popover'));
  const trigger = button(page, '입장권 받기');
  const tip = main(page).getByRole('tooltip');
  const text = '행사 시작 30분 전부터 입장합니다.';

  // 닫혀 있어도 설명은 이어져 있다.
  await expect(tip).toBeHidden();
  await expect(trigger).toHaveAccessibleDescription(text);
  await expect(observedValue(page, 'tooltip 안의 링크 · 버튼')).toHaveText('0개');

  await main(page).getByRole('textbox', { name: '다음 메모' }).first().focus();
  await page.keyboard.press(`Shift+${tabKey(browserName)}`);
  await expect(trigger).toBeFocused();
  await expect(tip).toBeVisible();
  await expect(tip).toHaveText(text);
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await expect(trigger).toBeFocused();

  // 초점이 떠났다 돌아오면 다시 열린다.
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(`Shift+${tabKey(browserName)}`);
  await expect(tip).toBeVisible();
  await page.keyboard.press(tabKey(browserName));
  await expect(tip).toBeHidden();

  await trigger.hover();
  await expect(tip).toBeVisible();
  await tip.hover();
  await expect(tip).toBeVisible();
  // 포인터를 트리거로 되돌린 뒤 닫는다. 그 자리에서 조금 움직여도 다시 열리지 않는다.
  await trigger.hover();
  await expect(tip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await trigger.hover({ position: { x: 3, y: 3 } });
  await expect(tip).toBeHidden();
  await page.mouse.move(0, 0);
  await trigger.hover();
  await expect(tip).toBeVisible();
});

test('13.4 the popover opens from its button, Tab goes inside, Escape returns, and an outside press does not', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto(url('tooltip-and-popover'));
  const trigger = button(page, '입장 조건 자세히');
  const help = main(page).getByRole('group', { name: '입장 조건 (교육 예시)', exact: true });
  const note = main(page).getByRole('textbox', { name: '다음 메모' }).last();

  await expect(observedValue(page, 'popover 지원')).toHaveText('예');
  await expect(help).toBeHidden();
  await press(page, trigger, 'Enter');
  await expect(help).toBeVisible();
  await expect(trigger).toBeFocused();

  await page.keyboard.press(tabKey(browserName));
  await expect(help.getByRole('link', { name: '이 페이지의 popover 설명으로 가기' })).toBeFocused();
  await page.keyboard.press(tabKey(browserName));
  await expect(help.getByRole('button', { name: '닫기', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(help).toBeHidden();
  await expect(trigger).toBeFocused();

  // 바깥의 입력 칸을 누르면 닫히고, 초점은 누른 칸에 남는다.
  await press(page, trigger, 'Enter');
  await expect(help).toBeVisible();
  await note.click({ position: { x: 8, y: 8 } });
  await expect(help).toBeHidden();
  await expect(note).toBeFocused();
  await expect(observedValue(page, '열리고 닫힌 횟수')).toHaveText('4');
});

/** 13.5 최종 과업의 신청 목록(교육 예시). */
const edit = (page: Page, name: string) => button(page, `${name} 신청 수정`);
const editWindow = (page: Page, name: string) => dialog(page, `신청 수정: ${name}`);
const confirmWindow = (page: Page) => dialog(page, '신청 삭제 확인');
const list = (page: Page) =>
  main(page).getByRole('region', { name: '행사 신청 목록 (교육 예시)', exact: true });

test('13.5 one Escape closes only the inner window, and the second returns to the row', async ({
  page,
  browserName,
}) => {
  await page.goto(url('focus-return-paths'));
  const opener = edit(page, '이도윤');
  const outer = editWindow(page, '이도윤');
  const remove = outer.getByRole('button', { name: '이 신청 삭제', exact: true });

  await press(page, opener, 'Enter');
  await expect(outer).toBeVisible();
  await expect(outer.getByRole('textbox', { name: '참가 인원', exact: true })).toBeFocused();

  // 열린 동안 다른 행의 버튼 자리를 눌러도 창이 바뀌지 않는다.
  await clickWhere(page, edit(page, '김하늘'));
  await expect(outer).toBeVisible();
  await expectTabStaysInModal(page, browserName);

  await press(page, remove, 'Enter');
  await expect(confirmWindow(page)).toBeVisible();
  await expect(
    confirmWindow(page).getByRole('button', { name: '취소', exact: true }),
  ).toBeFocused();
  await expect(confirmWindow(page)).toHaveAccessibleDescription('이도윤 님의 신청을 삭제합니다.');

  await page.keyboard.press('Escape');
  await expect(confirmWindow(page)).toBeHidden();
  await expect(outer).toBeVisible();
  await expect(remove).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(outer).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(observedValue(page, '이유')).toHaveText('Escape');
  await expect(observedValue(page, '예상한 요소에 실제로 도착했는지')).toHaveText('예');
  await expect(
    main(page).getByRole('region', { name: '복귀 이력' }).getByRole('listitem'),
  ).toHaveCount(2);
  await expect(list(page).getByRole('listitem')).toHaveCount(3);
});

test('13.5 deleting recovers to the next row, then the previous, then the add button, and can be restored', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  const remove = async (name: string) => {
    await press(page, edit(page, name), 'Enter');
    await press(
      page,
      editWindow(page, name).getByRole('button', { name: '이 신청 삭제', exact: true }),
      'Enter',
    );
    await press(
      page,
      confirmWindow(page).getByRole('button', { name: '삭제', exact: true }),
      'Enter',
    );
    await expect(confirmWindow(page)).toBeHidden();
    await expect(editWindow(page, name)).toBeHidden();
    await expect(edit(page, name)).toHaveCount(0);
    await expect(observedValue(page, '예상한 요소에 실제로 도착했는지')).toHaveText('예');
  };

  await remove('이도윤');
  await expect(edit(page, '박서연')).toBeFocused();
  await remove('박서연');
  await expect(edit(page, '김하늘')).toBeFocused();
  await remove('김하늘');
  await expect(button(page, '신청 추가')).toBeFocused();
  await expect(list(page).getByText('신청이 없습니다.', { exact: true })).toBeVisible();

  await page.keyboard.press('Enter');
  await expect(list(page).getByRole('listitem')).toHaveCount(1);
  await expect(button(page, '신청 추가')).toBeFocused();
  await button(page, '처음 상태로').click();
  await expect(list(page).getByRole('listitem')).toHaveCount(3);
  await expect(observedValue(page, '목록의 행')).toHaveText('김하늘, 이도윤, 박서연');
});

test('13.5 a late success from a closed window updates the list but leaves the open window and focus', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  const first = editWindow(page, '김하늘');
  const second = editWindow(page, '이도윤');

  await press(page, edit(page, '김하늘'), 'Enter');
  await first.getByRole('textbox', { name: '참가 인원', exact: true }).fill('5');
  await press(page, first.getByRole('button', { name: '저장', exact: true }), 'Enter');
  await expect(first.getByRole('status')).toHaveText(
    '저장 요청을 보냈습니다. 가상 서버의 응답을 기다립니다.',
  );
  await page.keyboard.press('Enter');
  await expect(first.getByRole('status')).toHaveText(
    '이미 저장 중입니다. 새 요청을 만들지 않았습니다.',
  );
  await expect(first.getByRole('button', { name: /성공 응답$/ })).toHaveCount(1);

  await page.keyboard.press('Escape');
  await expect(first).toBeHidden();
  await press(page, edit(page, '이도윤'), 'Enter');
  await expect(second).toBeVisible();

  const respond = second.getByRole('button', { name: '#1 성공 응답', exact: true });
  await press(page, respond, 'Enter');
  await expect(second).toBeVisible();
  await expect(respond).toBeFocused();
  await expect(respond).toHaveAttribute('aria-disabled', 'true');

  // 같은 응답을 또 보내도 달라지지 않는다.
  await page.keyboard.press('Enter');
  await expect(second).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(second).toBeHidden();
  await expect(edit(page, '이도윤')).toBeFocused();
  await expect(list(page).getByText('김하늘 · 5명', { exact: true })).toBeVisible();
  const history = main(page).getByRole('region', { name: '복귀 이력' });
  await expect(history.getByText(/이전 창의 늦은 성공/)).toHaveCount(1);
});

test('13.5 a failure keeps the window and the value, and a retry closes and returns once', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  const window = editWindow(page, '박서연');
  const field = window.getByRole('textbox', { name: '참가 인원', exact: true });
  const save = window.getByRole('button', { name: '저장', exact: true });

  await press(page, edit(page, '박서연'), 'Enter');
  await field.fill('4');
  await press(page, save, 'Enter');
  await press(page, window.getByRole('button', { name: '#1 실패 응답', exact: true }), 'Enter');
  await expect(window).toBeVisible();
  await expect(window.getByRole('alert')).toHaveText(
    '저장하지 못했습니다. 입력한 값은 그대로 있습니다. 다시 저장해 보세요.',
  );
  await expect(field).toHaveValue('4');
  await expect(list(page).getByText('박서연 · 3명', { exact: true })).toBeVisible();

  await press(page, save, 'Enter');
  await expect(window.getByRole('alert')).toHaveText('');
  await press(page, window.getByRole('button', { name: '#2 성공 응답', exact: true }), 'Enter');
  await expect(window).toBeHidden();
  await expect(edit(page, '박서연')).toBeFocused();
  await expect(list(page).getByText('박서연 · 4명', { exact: true })).toBeVisible();
  await expect(observedValue(page, '이유')).toHaveText('저장 완료');
  await expect(observedValue(page, '대기 중인 저장')).toHaveText('0건');
});

test('13.5 leaving with a pending save and an open window leaves no errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('focus-return-paths'));
  await press(page, edit(page, '김하늘'), 'Enter');
  await press(
    page,
    editWindow(page, '김하늘').getByRole('button', { name: '저장', exact: true }),
    'Enter',
  );
  await page.goto(url('modal-dialog'));
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});

test('13.5 the record form names six fields per scene and shows the solution on request', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  await expect(main(page).getByRole('textbox', { name: /^장면 \d: .+ — / })).toHaveCount(18);
  const solution = main(page).getByRole('table', { name: /^풀이 \(교육 예시\) — 장면 1/ });
  await expect(solution).toBeHidden();
  await main(page).getByText('풀이 보기 — 장면 1: 안쪽 창만 닫기', { exact: true }).click();
  await expect(solution).toBeVisible();
});

test('13.2 after the modal closes the background takes a press again, and each window records its own way of closing', async ({
  page,
}) => {
  await page.goto(url('dialog-responsibilities'));
  const memo = dialog(page, '메모 창 (교육 예시)');
  const confirm = dialog(page, '확인 창 (교육 예시)');

  await press(page, button(page, 'show()로 메모 창 열기'), 'Enter');
  await expect(memo).toHaveAttribute('open', '');
  expect(await memo.evaluate("(el) => el.matches(':modal')")).toBe(false);

  await press(page, button(page, 'showModal()로 확인 창 열기'), 'Enter');
  expect(await confirm.evaluate("(el) => el.matches(':modal')")).toBe(true);
  await clickWhere(page, button(page, '배경 버튼'));
  await expect(main(page).getByText('배경 버튼을 누른 횟수: 0', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(confirm).toBeHidden();
  await expect(memo).toBeVisible();

  // 닫힌 뒤에는 같은 자리를 누르면 배경 버튼이 받는다.
  await clickWhere(page, button(page, '배경 버튼'));
  await expect(main(page).getByText('배경 버튼을 누른 횟수: 1', { exact: true })).toBeVisible();

  // 앞 창을 Escape로 닫았어도, 이 창은 버튼으로 닫혔다고 적힌다.
  await press(page, memo.getByRole('button', { name: '닫기', exact: true }), 'Enter');
  await expect(memo).toBeHidden();
  await expect(observedValue(page, '마지막으로 닫힌 방식')).toHaveText('닫기 버튼');
});

test('13.4 a touch pointer does not open the tooltip, and the same text is in the body', async ({
  page,
}) => {
  await page.goto(url('tooltip-and-popover'));
  const trigger = button(page, '입장권 받기');
  const tip = main(page).getByRole('tooltip');

  await trigger.dispatchEvent('pointerover', { pointerType: 'touch', bubbles: true });
  await expect(tip).toBeHidden();
  await expect(
    main(page).getByText('입장 안내: 행사 시작 30분 전부터 입장합니다. (tooltip과 같은 글)'),
  ).toBeVisible();
  await expect(tip.locator('a, button')).toHaveCount(0);
});

test('13.4 the popover close button hides it and returns focus to the button that opened it', async ({
  page,
  browserName,
}) => {
  await page.goto(url('tooltip-and-popover'));
  const trigger = button(page, '입장 조건 자세히');
  const help = main(page).getByRole('group', { name: '입장 조건 (교육 예시)', exact: true });

  await press(page, trigger, 'Enter');
  await expect(help).toBeVisible();
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await expect(help.getByRole('button', { name: '닫기', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(help).toBeHidden();
  await expect(trigger).toBeFocused();

  // 다시 열 수 있다.
  await page.keyboard.press('Enter');
  await expect(help).toBeVisible();
});

test('13.5 final task: cancel the nested confirmation, then really delete, then open the neighbor that received focus', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  const outer = editWindow(page, '이도윤');
  const remove = outer.getByRole('button', { name: '이 신청 삭제', exact: true });

  await press(page, edit(page, '이도윤'), 'Enter');
  await press(page, remove, 'Enter');
  // 처음 초점은 취소 버튼이다. 그대로 Enter를 누르면 지워지지 않는다.
  await expect(
    confirmWindow(page).getByRole('button', { name: '취소', exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(confirmWindow(page)).toBeHidden();
  await expect(outer).toBeVisible();
  await expect(remove).toBeFocused();
  await expect(list(page).getByRole('listitem')).toHaveCount(3);
  await expect(list(page).getByText('이도윤 · 1명', { exact: true })).toBeVisible();

  await page.keyboard.press('Enter');
  await press(
    page,
    confirmWindow(page).getByRole('button', { name: '삭제', exact: true }),
    'Enter',
  );
  await expect(confirmWindow(page)).toBeHidden();
  await expect(outer).toBeHidden();
  await expect(list(page).getByRole('listitem')).toHaveCount(2);
  await expect(list(page).getByText(/이도윤/)).toHaveCount(0);
  await expect(edit(page, '박서연')).toBeFocused();
  await expect(main(page).locator('dialog[open]')).toHaveCount(0);

  // 초점을 받은 이웃 행에서 새로 연다. 지난 창의 값이 아니라 이 행의 값이 들어 있다.
  await page.keyboard.press('Enter');
  const next = editWindow(page, '박서연');
  await expect(next).toBeVisible();
  await expect(next.getByRole('textbox', { name: '참가 인원', exact: true })).toBeFocused();
  await expect(next.getByRole('textbox', { name: '참가 인원', exact: true })).toHaveValue('3');
  await page.keyboard.press('Escape');
  await expect(next).toBeHidden();
  await expect(edit(page, '박서연')).toBeFocused();

  // 닫힌 뒤에는 배경의 다른 행이 다시 눌린다.
  await clickWhere(page, edit(page, '김하늘'));
  await expect(editWindow(page, '김하늘')).toBeVisible();
});

test('13.5 a late failure from a closed window does not put an error in the new window, and an invalid party size sends nothing', async ({
  page,
}) => {
  await page.goto(url('focus-return-paths'));
  const first = editWindow(page, '김하늘');
  const second = editWindow(page, '이도윤');

  await press(page, edit(page, '김하늘'), 'Enter');
  await first.getByRole('textbox', { name: '참가 인원', exact: true }).fill('');
  await press(page, first.getByRole('button', { name: '저장', exact: true }), 'Enter');
  await expect(first.getByRole('alert')).toHaveText(
    '인원은 1 이상의 숫자로 적습니다. 요청을 보내지 않았습니다.',
  );
  await expect(first.getByRole('button', { name: /응답$/ })).toHaveCount(0);

  await first.getByRole('textbox', { name: '참가 인원', exact: true }).fill('5');
  await press(page, first.getByRole('button', { name: '저장', exact: true }), 'Enter');
  await page.keyboard.press('Escape');
  await expect(first).toBeHidden();

  await press(page, edit(page, '이도윤'), 'Enter');
  await press(page, second.getByRole('button', { name: '#1 실패 응답', exact: true }), 'Enter');
  await expect(second).toBeVisible();
  await expect(second.getByRole('alert')).toHaveText('');
  await expect(second.getByRole('textbox', { name: '참가 인원', exact: true })).toHaveValue('1');
  await expect(list(page).getByText('김하늘 · 2명', { exact: true })).toBeVisible();
});
