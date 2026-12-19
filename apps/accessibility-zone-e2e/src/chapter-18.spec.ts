import { expect, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 18장 여섯 페이지(18.1~18.6) 검사. 18.6의 다음 페이지는 19.1이다.
 * 18.1~18.5는 실습 없이 표와 절차로 이루어져 있어 링크의 목적지와 과업의 시작 요소, 구조를 보고,
 * 18.6은 기록 양식의 동작을 본다. 양식 검사가 견주는 글은 학습 화면의 문구뿐이다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * NVDA · VoiceOver · TalkBack의 키와 제스처는 흉내 내지 않는다. 이 검사는 어떤 보조기술의 결과도 증명하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'support-matrix',
    ko: {
      label: '18.1 지원 조합과 판정 기준',
      h1: '지원 조합 · 버전 · 설정 · 과업 · 판정 기준 정하기',
    },
    en: {
      label: '18.1 Support combinations and criteria',
      h1: 'Deciding supported combinations, versions, settings, tasks, and pass criteria',
    },
  },
  {
    id: 'nvda-windows',
    ko: {
      label: '18.2 NVDA와 Windows 브라우저',
      h1: 'NVDA와 Windows 브라우저에서 문서 · 폼 · 복합 UI 검증하기',
    },
    en: {
      label: '18.2 NVDA and Windows browsers',
      h1: 'Verifying documents, forms, and composite UI with NVDA and Windows browsers',
    },
  },
  {
    id: 'voiceover-macos',
    ko: {
      label: '18.3 VoiceOver와 macOS Safari',
      h1: 'VoiceOver와 macOS Safari에서 커서 · Rotor · 상호작용 검증하기',
    },
    en: {
      label: '18.3 VoiceOver and macOS Safari',
      h1: 'Verifying cursor, rotor, and interaction with VoiceOver and macOS Safari',
    },
  },
  {
    id: 'mobile-screen-readers',
    ko: {
      label: '18.4 iOS VoiceOver와 Android TalkBack',
      h1: 'iOS VoiceOver와 Android TalkBack으로 모바일 웹 검증하기',
    },
    en: {
      label: '18.4 iOS VoiceOver and Android TalkBack',
      h1: 'Verifying the mobile web with iOS VoiceOver and Android TalkBack',
    },
  },
  {
    id: 'additional-environments',
    ko: {
      label: '18.5 추가 환경의 검증 계획',
      h1: 'JAWS · 확대 · 음성 제어 · 스위치 · 점자 환경의 추가 검증 계획하기',
    },
    en: {
      label: '18.5 Planning additional environments',
      h1: 'Planning additional verification for JAWS, magnification, voice control, switch, and braille environments',
    },
  },
  {
    id: 'evidence-comparison',
    ko: {
      label: '18.6 차이 기록과 결함 보고',
      h1: '음성 문장 차이와 의미 · 상태 · 과업 실패를 구분해 기록하기',
    },
    en: {
      label: '18.6 Recording differences and reports',
      h1: 'Recording speech wording differences apart from meaning, state, and task failures',
    },
  },
];

/** 18.6의 다음 페이지. 18장 목록에는 넣지 않는다. */
const after = {
  id: 'detection-coverage',
  ko: {
    label: '19.1 검사 방법별 탐지 범위',
    h1: 'Lint · DOM 검사 · 브라우저 검사 · 사용자 평가의 탐지 범위',
  },
  en: {
    label: '19.1 What each check detects',
    h1: 'What lint, DOM checks, browser checks, and user evaluation can detect',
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

/** 문서 전체의 중복 id 수. */
const duplicateIds = (page: Page) =>
  page.evaluate(
    "(() => { const ids = [...document.querySelectorAll('[id]')].map((el) => el.id); return ids.length - new Set(ids).size; })()",
  ) as Promise<number>;

/** 과업 링크의 목적지와, 그 섹션에서 과업을 시작하는 요소. */
type Task = {
  path: string;
  hash: string;
  label: string;
  start: (page: Page) => ReturnType<Page['locator']>;
};

const tasks: Record<string, Task> = {
  T1: {
    path: 'screen-reader-start',
    hash: 'practice-sample',
    label: '03.5 화면 낭독기 시작하기',
    start: (page) => main(page).getByRole('heading', { level: 3, name: '예제: 배송 메모' }),
  },
  T2: {
    path: 'error-summary',
    hash: 'summary-to-field',
    label: '11.3 오류 요약과 수정 제안',
    start: (page) =>
      main(page)
        .locator('section[aria-labelledby="summary-to-field"]')
        .getByRole('textbox', { name: '이메일 (필수)' }),
  },
  T3: {
    path: 'combobox-autocomplete',
    hash: 'combobox-practice',
    label: '14.3 Combobox와 Autocomplete',
    start: (page) => main(page).getByRole('combobox', { name: '행사 도시', exact: true }),
  },
  T4: {
    path: 'input-switching',
    hash: 'final-task',
    label: '15.5 입력 방식 전환',
    start: (page) => main(page).getByRole('button', { name: 'B 아래로', exact: true }),
  },
  T5: {
    path: 'optimistic-recovery',
    hash: 'final-task',
    label: '16.8 낙관적 갱신과 실패 복구',
    start: (page) => main(page).getByRole('textbox', { name: 'S17 좌석 수', exact: true }),
  },
  T6: {
    path: 'embedded-frames',
    hash: 'frame-practice',
    label: '17.2 iframe · 임베드의 책임 범위',
    start: (page) => main(page).locator('iframe[title="S17 행사장 경로 (교육 예시)"]'),
  },
};

/** 페이지마다 본문에 있어야 하는 과업 링크. */
const taskLinks: Record<string, string[]> = {
  'support-matrix': ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
  'nvda-windows': ['T1', 'T2', 'T3'],
  'voiceover-macos': ['T1', 'T2', 'T3', 'T6'],
  'mobile-screen-readers': ['T1', 'T4', 'T2', 'T6'],
  'additional-environments': ['T2', 'T4', 'T5'],
  'evidence-comparison': ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
};

const hrefOf = (task: Task) => `${url(task.path)}#${task.hash}`;
const linkTo = (page: Page, href: string) => main(page).locator(`a[href="${href}"]`).first();

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 18.1 to 18.6 next links have the right name, href, and destination, and 18.6 leads to 19.1`, async ({
    page,
  }) => {
    test.slow();
    await useLocale(page, locale);
    for (const [i, entry] of pages.slice(0, -1).entries()) {
      const target = pages[i + 1];
      await page.goto(url(entry.id));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
      const next = page.getByRole('navigation', { name: nextNav[locale] }).getByRole('link');
      await expect(next).toHaveAccessibleName(escaped(target[locale].label));
      await expect(next).toHaveAttribute('href', url(target.id));
      await next.click();
      await expect(page).toHaveURL(new RegExp(`${url(target.id)}$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(target[locale].h1);
    }
    const next = page.getByRole('navigation', { name: nextNav[locale] }).getByRole('link');
    await expect(next).toHaveAccessibleName(escaped(after[locale].label));
    await expect(next).toHaveAttribute('href', url(after.id));
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${url(after.id)}$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(after[locale].h1);
  });

  test(`${locale}: the menu lists six chapter 18 pages and four chapter 17 pages, and each title is unique and matches`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const titles: string[] = [];
    for (const entry of pages) {
      await page.goto(url(entry.id));
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
      titles.push(await page.title());
      const nav = page.getByRole('navigation', { name: menu[locale] });
      await expect(nav.getByRole('link', { name: /^18\./ })).toHaveCount(pages.length);
      await expect(nav.getByRole('link', { name: /^17\./ })).toHaveCount(4);
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
    }
    expect(new Set(titles).size).toBe(pages.length);
  });
}

for (const entry of pages) {
  test(`${entry.id}: one h1, unique ids, a chapter eyebrow of six, and inputs only in the 18.6 exercise`, async ({
    page,
  }) => {
    await page.goto(url(entry.id));
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
    expect(await duplicateIds(page)).toBe(0);
    await expect(
      main(page).getByText(`18장 · ${pages.indexOf(entry) + 1} / 6`, { exact: true }),
    ).toBeVisible();
    // 18.1~18.5는 표와 절차만으로 읽는다. 입력란은 18.6의 기록 양식에만 있다.
    await expect(
      main(page).locator(
        ':is(textarea, input, select):not(section[aria-labelledby="final-task"] *)',
      ),
    ).toHaveCount(0);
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

  test(`${entry.id}: each task link goes to its section and starting element, and Back returns to the link`, async ({
    page,
  }) => {
    test.slow();
    for (const id of taskLinks[entry.id]) {
      const task = tasks[id];
      await page.goto(url(entry.id));
      const link = linkTo(page, hrefOf(task));
      await expect(link).toHaveAccessibleName(task.label);
      await link.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${url(task.path)}#${task.hash}$`));
      await expect(page.locator(`#${task.hash}`)).toHaveCount(1);
      await expect(task.start(page)).toBeVisible();

      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`${url(entry.id)}$`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.ko.h1);
      await expect(linkTo(page, hrefOf(task))).toBeVisible();
    }
  });
}

test('18.1 the six task links are reached in order by Tab and back by reverse Tab', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('support-matrix'));
  const order = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((id) => linkTo(page, hrefOf(tasks[id])));
  await order[0].focus();
  for (const link of order.slice(1)) {
    await page.keyboard.press(tab);
    await expect(link).toBeFocused();
  }
  for (const link of order.slice(0, -1).reverse()) {
    await page.keyboard.press(`Shift+${tab}`);
    await expect(link).toBeFocused();
  }
});

test('18.1 the tables alone give tiers, verdicts, and the not-run wording, and the record form can be copied', async ({
  page,
}) => {
  await page.goto(url('support-matrix'));
  const tiers = main(page).getByRole('table', { name: '조합의 세 등급 (예시 정책)' });
  await expect(tiers.getByRole('row')).toHaveCount(4);
  const environment = main(page).getByRole('table', { name: '환경표의 칸' });
  await expect(environment.getByRole('row')).toHaveCount(11);
  await expect(
    main(page).getByRole('table', { name: '과업 여섯 개 (가상의 데이터)' }).getByRole('row'),
  ).toHaveCount(7);
  const verdicts = main(page).getByRole('table', { name: '판정의 네 값' });
  await expect(verdicts.getByRole('row')).toHaveCount(5);
  await expect(verdicts).toContainText('실습 준비 완료, 해당 조합 미실행');
  await expect(
    main(page).getByRole('table', { name: '예상 판정 사례 (예시이며 실측이 아님)' }),
  ).toBeVisible();

  const form = main(page).locator('section[aria-labelledby="record-template"] pre');
  await expect(form).toContainText('보조기술(이름 · 버전):');
  await expect(form).toContainText('원복 방법:');
  await expect(form).toContainText('실행하지 않은 조합: 실습 준비 완료, 해당 조합 미실행');
  await expect(
    main(page)
      .locator('section[aria-labelledby="record-template"]')
      .getByRole('button', { name: '복사' }),
  ).toBeVisible();
  // 돌아오는 방법은 과업 표보다 먼저 나온다.
  const before = await page.evaluate(
    "(() => { const section = document.querySelector('section[aria-labelledby=task-set]'); const note = section.querySelector('aside'); const table = section.querySelector('table'); return Boolean(note.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING); })()",
  );
  expect(before).toBe(true);
});

test('18.2 to 18.4 start with start, stop, and restore, and mark their procedures as not measured', async ({
  page,
}) => {
  await page.goto(url('nvda-windows'));
  const nvda = main(page).getByRole('table', { name: '과업 전에 확인하는 NVDA 조작' });
  await expect(nvda.getByRole('row')).toHaveCount(7);
  await expect(nvda.getByRole('row', { name: /^종료/ })).toContainText('NVDA+Q');
  await expect(
    main(page).getByRole('table', {
      name: 'NVDA로 하는 세 과업 (절차 안내이며 실측 결과가 아님)',
    }),
  ).toBeVisible();
  await expect(
    main(page).getByRole('link', { name: '03.5 화면 낭독기 시작하기' }).first(),
  ).toHaveAttribute('href', `${url('screen-reader-start')}#path-nvda`);

  await page.goto(url('voiceover-macos'));
  const voiceOver = main(page).getByRole('table', { name: '과업 전에 확인하는 VoiceOver 조작' });
  await expect(voiceOver.getByRole('row')).toHaveCount(6);
  await expect(voiceOver.getByRole('row', { name: /^시작과 종료/ })).toContainText('Command-F5');
  await expect(
    main(page).getByRole('table', {
      name: 'VoiceOver로 하는 세 과업 (절차 안내이며 실측 결과가 아님)',
    }),
  ).toBeVisible();
  await expect(
    main(page).getByRole('link', { name: '03.5 화면 낭독기 시작하기' }).first(),
  ).toHaveAttribute('href', `${url('screen-reader-start')}#path-voiceover`);

  await page.goto(url('mobile-screen-readers'));
  const mobile = main(page).getByRole('table', { name: '두 플랫폼의 시작 · 정지 · 도움말' });
  await expect(mobile.getByRole('row')).toHaveCount(5);
  await expect(mobile.getByRole('columnheader')).toHaveText([
    '목적',
    'iOS · VoiceOver',
    'Android · TalkBack',
  ]);
  await expect(
    main(page).getByRole('table', {
      name: '모바일에서 하는 네 단계 (절차 안내이며 실측 결과가 아님)',
    }),
  ).toBeVisible();
});

test('en: 18.1 task links carry English labels and reach the English starting elements', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.goto(url('support-matrix'));
  const sample = linkTo(page, hrefOf(tasks.T1));
  await expect(sample).toHaveAccessibleName('03.5 Starting a screen reader');
  await sample.click();
  await expect(page).toHaveURL(/\/accessibility\/screen-reader-start#practice-sample$/);
  await expect(
    main(page).getByRole('heading', { level: 3, name: 'Example: Delivery note' }),
  ).toBeVisible();

  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0].en.h1);
  await linkTo(page, hrefOf(tasks.T3)).click();
  await expect(page).toHaveURL(/\/accessibility\/combobox-autocomplete#combobox-practice$/);
  await expect(main(page).getByRole('combobox', { name: 'Event city', exact: true })).toBeVisible();
});

test('18.5 plans five environments in one table, marks unconfirmed cells, and gives a blank form', async ({
  page,
}) => {
  await page.goto(url('additional-environments'));
  const plan = main(page).getByRole('table', {
    name: '추가 검증 계획 (예시 정책이며 실측이 아님)',
  });
  await expect(plan.getByRole('row')).toHaveCount(6);
  await expect(plan.getByRole('columnheader')).toHaveText([
    '조합',
    '우선순위와 이유',
    '버전 · 설정',
    '준비물',
    '과업과 최소 조작',
    '성공 조건',
    '보류 사유와 다음 담당자',
  ]);
  const entry = main(page).getByRole('table', {
    name: '다섯 환경의 진입 · 도움 · 종료 (도움말에서 확인한 범위)',
  });
  await expect(entry.getByRole('row')).toHaveCount(7);
  await expect(entry.getByRole('row', { name: /^JAWS/ })).toContainText('확인하지 못함');
  await expect(
    main(page).getByRole('table', { name: '환경마다 한 가지 실제 시도' }).getByRole('row'),
  ).toHaveCount(6);
  await expect(
    main(page).locator('section[aria-labelledby="not-run-alternatives"] pre'),
  ).toContainText('미실행 · 보류 사유:');
});

/** 18.6 기록 양식의 칸. 이름은 화면의 보이는 label이다. */
const area = (page: Page, name: string) => main(page).getByRole('textbox', { name, exact: true });
const choice = (page: Page, name: string) =>
  main(page).getByRole('combobox', { name, exact: true });
const tidy = (page: Page) => main(page).getByRole('button', { name: '기록 정리', exact: true });
const summaryOf = (page: Page) => main(page).locator('section[aria-labelledby="evidence-summary"]');

const fillCommon = async (page: Page) => {
  await choice(page, '과업').selectOption({ label: 'T4 · 15.5 B를 아래로 옮겼다가 되돌리기' });
  await area(page, '출발 상태').fill('순서 A, B, C');
  await area(page, '기대하는 의미와 동작').fill('한 번에 한 칸');
};

const fillDirect = async (page: Page, letter: 'A' | 'B', observed: string) => {
  await choice(page, `조건 ${letter} — 출처`).selectOption({ label: '직접 관찰' });
  await area(page, `조건 ${letter} — 환경`).fill(`환경 ${letter}`);
  await area(page, `조건 ${letter} — 단계`).fill('아래로 한 번');
  await area(page, `조건 ${letter} — 관찰`).fill(observed);
  await choice(page, `조건 ${letter} — 과업 결과`).selectOption({ label: '독립 완료' });
};

test('18.6 A and B are independent, and a direct observation and a not-run condition are tidied together', async ({
  page,
}) => {
  await page.goto(url('evidence-comparison'));
  // 출처는 비어 있는 채로 시작한다. 직접 관찰이 기본값이 아니다.
  await expect(choice(page, '조건 A — 출처')).toHaveValue('');
  await expect(choice(page, '조건 B — 출처')).toHaveValue('');

  await fillCommon(page);
  await fillDirect(page, 'A', 'A에서 본 것');
  await expect(area(page, '조건 B — 관찰')).toHaveValue('');

  await choice(page, '조건 B — 출처').selectOption({ label: '미실행' });
  await expect(area(page, '조건 B — 관찰')).toHaveCount(0);
  await expect(choice(page, '두 조건의 차이')).toHaveCount(0);
  await area(page, '조건 B — 미실행 사유와 다음 시도').fill('기기 없음, 다음 주');

  await tidy(page).click();
  await expect(main(page).getByRole('status')).toHaveText(
    '기록을 정리했습니다. 아래 글을 직접 선택해 복사하세요. 이 사이트에는 저장되지 않습니다.',
  );
  const text = summaryOf(page).locator('pre');
  await expect(summaryOf(page).getByRole('heading')).toHaveText('정리한 기록 (일반 텍스트)');
  await expect(text).toContainText('출처: 직접 관찰');
  await expect(text).toContainText('관찰: A에서 본 것');
  await expect(text).toContainText('출처: 미실행');
  await expect(text).toContainText('미실행 사유와 다음 시도: 기기 없음, 다음 주');
  await expect(text).toContainText('두 조건의 차이: 비교하지 않음 (실행하지 않은 조건이 있음)');
  // 정리는 주소와 브라우저 저장소를 바꾸지 않는다.
  await expect(page).toHaveURL(new RegExp(`${url('evidence-comparison')}$`));
});

test('18.6 missing fields: a named summary takes focus, its link goes to the field, and fixing changes what is asked', async ({
  page,
}) => {
  await page.goto(url('evidence-comparison'));
  await tidy(page).click();
  const title = main(page).getByRole('heading', { name: '채울 칸이 5개 있습니다' });
  await expect(title).toBeFocused();
  await expect(summaryOf(page)).toHaveCount(0);

  await main(page).getByRole('link', { name: '조건 A — 출처: 하나를 골라 주세요.' }).click();
  const source = choice(page, '조건 A — 출처');
  await expect(source).toBeFocused();
  await expect(source).toHaveAttribute('aria-invalid', 'true');
  await expect(source).toHaveAccessibleDescription('하나를 골라 주세요.');

  // 직접 관찰을 고르면, 다음 정리에서 근거가 될 칸을 채우라고 안내한다.
  await source.selectOption({ label: '직접 관찰' });
  await expect(source).not.toHaveAttribute('aria-invalid', 'true');
  await tidy(page).click();
  await expect(main(page).getByRole('heading', { name: '채울 칸이 8개 있습니다' })).toBeFocused();
  await expect(
    main(page).getByRole('link', { name: '조건 A — 관찰: 이 칸을 채워 주세요.' }),
  ).toBeVisible();
  await expect(area(page, '조건 A — 관찰')).toHaveAccessibleDescription(/이 칸을 채워 주세요\./);

  // 미실행은 사유와 다음 시도만 있어도 정리된다.
  await fillCommon(page);
  await fillDirect(page, 'A', 'A에서 본 것');
  await choice(page, '조건 B — 출처').selectOption({ label: '미실행' });
  await area(page, '조건 B — 미실행 사유와 다음 시도').fill('기기 없음');
  await tidy(page).click();
  await expect(main(page).getByRole('heading', { name: /^채울 칸이/ })).toHaveCount(0);
  await expect(summaryOf(page).locator('pre')).toContainText('출처: 미실행');
});

test('18.6 an edit marks the tidied text as old, a not-run condition drops its earlier observation, and switching back keeps it', async ({
  page,
}) => {
  await page.goto(url('evidence-comparison'));
  await fillCommon(page);
  await fillDirect(page, 'A', 'A에서 본 것');
  await fillDirect(page, 'B', 'B에서 본 것');
  await choice(page, '두 조건의 차이').selectOption({ label: '표현만 다름' });
  await tidy(page).click();
  const text = summaryOf(page).locator('pre');
  await expect(text).toContainText('관찰: B에서 본 것');
  await expect(text).toContainText('두 조건의 차이: 표현만 다름');

  await choice(page, '조건 B — 출처').selectOption({ label: '미실행' });
  await expect(summaryOf(page).getByRole('heading')).toHaveText(
    '이전에 정리한 기록 (수정 전 내용)',
  );
  await expect(main(page).getByRole('status')).toHaveText('');

  await area(page, '조건 B — 미실행 사유와 다음 시도').fill('기기 반납');
  await tidy(page).click();
  await expect(summaryOf(page).getByRole('heading')).toHaveText('정리한 기록 (일반 텍스트)');
  await expect(text).not.toContainText('B에서 본 것');
  await expect(text).not.toContainText('표현만 다름');
  await expect(text).toContainText('관찰: A에서 본 것');

  // 미실행으로 바꿔도 적어 둔 관찰은 지워지지 않는다. 되돌리면 그대로 있다.
  await choice(page, '조건 B — 출처').selectOption({ label: '직접 관찰' });
  await expect(area(page, '조건 B — 관찰')).toHaveValue('B에서 본 것');
  await area(page, '조건 A — 관찰').fill('A에서 다시 본 것');
  await tidy(page).click();
  await expect(text).toContainText('관찰: A에서 다시 본 것');
  await expect(text).toContainText('관찰: B에서 본 것');
  // 미실행일 때 적은 사유는 실행한 조건의 가설 칸으로 넘어가지 않는다.
  await expect(text).not.toContainText('기기 반납');
  await expect(area(page, '조건 B — 가설 · 담당 · 다음 재검사')).toHaveValue('');
});

test('18.6 the solution opens and closes without touching the record, and reset asks first', async ({
  page,
}) => {
  await page.goto(url('evidence-comparison'));
  const start = area(page, '출발 상태');
  await start.fill('순서 A, B, C');

  const reveal = main(page)
    .locator('section[aria-labelledby="final-task"] details')
    .filter({ hasText: '가상 사례 B' });
  await reveal.locator('summary').click();
  await expect(reveal.locator('pre')).toContainText('출처: 교육 사례');
  await reveal.locator('summary').click();
  await expect(reveal.locator('pre')).toBeHidden();
  await expect(start).toHaveValue('순서 A, B, C');

  const reset = main(page).getByRole('button', { name: '초기화', exact: true });
  await reset.click();
  const confirm = main(page).getByRole('group', {
    name: '입력한 기록과 정리한 글을 모두 지울까요?',
  });
  const cancel = confirm.getByRole('button', { name: '취소', exact: true });
  await expect(cancel).toBeFocused();
  await cancel.click();
  await expect(confirm).toHaveCount(0);
  await expect(reset).toBeFocused();
  await expect(start).toHaveValue('순서 A, B, C');

  await reset.click();
  await confirm.getByRole('button', { name: '모두 지우기', exact: true }).click();
  await expect(start).toHaveValue('');
  await expect(choice(page, '과업')).toBeFocused();
  await expect(main(page).getByRole('status')).toHaveText('입력과 정리한 글을 모두 지웠습니다.');
});

test('18.6 the blank form and the case table work without the exercise, and the English form has its own labels', async ({
  page,
}) => {
  await page.goto(url('evidence-comparison'));
  const blank = main(page).locator('section[aria-labelledby="final-task"] pre').first();
  await expect(blank).toContainText('[조건 A]');
  await expect(blank).toContainText('(미실행이면) 사유와 다음 시도:');
  await expect(
    main(page)
      .getByRole('table', { name: '가상 사례 다섯 개와 분류 (실제 제품 결과가 아님)' })
      .getByRole('row'),
  ).toHaveCount(6);

  await useLocale(page, 'en');
  await page.reload();
  await main(page).getByRole('button', { name: 'Tidy the record', exact: true }).click();
  await expect(main(page).getByRole('heading', { name: '5 fields to fill in' })).toBeFocused();
  await expect(main(page).getByRole('combobox', { name: 'Condition A — Source' })).toHaveValue('');
});

test('18.6 typing and tidying send nothing and leave the address and browser storage as they were', async ({
  page,
}) => {
  const marker = 'zq-18-6-marker';
  await page.goto(url('evidence-comparison'));
  const stored = () =>
    page.evaluate(
      'JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie])',
    );
  const before = await stored();
  const carried: string[] = [];
  page.on('request', (request) => {
    if (`${request.url()} ${request.postData() ?? ''}`.includes(marker))
      carried.push(request.url());
  });

  await fillCommon(page);
  await fillDirect(page, 'A', marker);
  await choice(page, '조건 B — 출처').selectOption({ label: '미실행' });
  await area(page, '조건 B — 미실행 사유와 다음 시도').fill(marker);
  await tidy(page).click();
  await expect(summaryOf(page).locator('pre')).toContainText(`관찰: ${marker}`);

  expect(carried).toEqual([]);
  expect(await stored()).toBe(before);
  await expect(page).toHaveURL(new RegExp(`${url('evidence-comparison')}$`));
  // 새로 고치면 기록은 남지 않는다. 본문이 미리 알린 대로다.
  await page.reload();
  await expect(area(page, '출발 상태')).toHaveValue('');
  await expect(summaryOf(page)).toHaveCount(0);
});

test('18.6 at 320 pixels with forced colors and large text, the keyboard reaches the error summary, the field, and reset, all in view', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('support-matrix'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.emulateMedia({ forcedColors: 'active' });
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('evidence-comparison'));
  await expect(page.locator('html')).toHaveAttribute('data-font-size', 'lg');
  test.info().annotations.push({
    type: 'observation',
    description: `forced-colors media matches: ${await page.evaluate("matchMedia('(forced-colors: active)').matches")}`,
  });

  await tidy(page).focus();
  await page.keyboard.press('Enter');
  const title = main(page).getByRole('heading', { name: '채울 칸이 5개 있습니다' });
  await expect(title).toBeFocused();
  await expect(title).toBeInViewport();
  await page.keyboard.press(tab);
  await expect(main(page).getByRole('link', { name: '과업: 하나를 골라 주세요.' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(choice(page, '과업')).toBeFocused();
  await expect(choice(page, '과업')).toBeInViewport();
  expect(await page.evaluate('getComputedStyle(document.activeElement).outlineStyle')).not.toBe(
    'none',
  );

  await page.setViewportSize({ width: 844, height: 390 });
  const reset = main(page).getByRole('button', { name: '초기화', exact: true });
  await reset.focus();
  await page.keyboard.press('Enter');
  const cancel = main(page).getByRole('button', { name: '취소', exact: true });
  await expect(cancel).toBeFocused();
  await expect(cancel).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  const overflow = await page.evaluate(
    "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
  );
  expect(overflow).toBe(false);
});
