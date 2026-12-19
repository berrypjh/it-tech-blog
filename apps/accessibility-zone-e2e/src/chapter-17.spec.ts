import { expect, type Locator, type Page, test } from '@playwright/test';

import { tabKey } from './keys';

/**
 * 17장 네 페이지(17.1~17.4) 검사. 17.4의 다음 페이지는 18.1이다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * Playwright가 shadow root와 프레임 안을 읽는 것은 검사 도구의 권한이고, 페이지 스크립트의 권한과 다르다.
 * 엔진마다 다를 수 있는 값은 단언하지 않고 관찰로 남긴다. 화면 낭독기의 발화는 이 검사가 증명하지 않는다.
 */
type Entry = { id: string; ko: { label: string; h1: string }; en: { label: string; h1: string } };

const pages: Entry[] = [
  {
    id: 'shadow-dom-boundaries',
    ko: {
      label: '17.1 Shadow DOM의 이름 · 포커스 경계',
      h1: 'Web Components · Shadow DOM의 이름 · 관계 · 포커스 경계',
    },
    en: {
      label: '17.1 Shadow DOM names and focus',
      h1: 'Names, relationships, and focus boundaries in Web Components and Shadow DOM',
    },
  },
  {
    id: 'embedded-frames',
    ko: {
      label: '17.2 iframe · 임베드의 책임 범위',
      h1: 'iframe · 임베드 · 서드파티 위젯의 탐색과 책임 범위',
    },
    en: {
      label: '17.2 iframes, embeds, and responsibility',
      h1: 'Navigation and responsibility for iframes, embeds, and third-party widgets',
    },
  },
  {
    id: 'editor-and-user-content',
    ko: {
      label: '17.3 편집기와 사용자 생성 콘텐츠',
      h1: '콘텐츠 편집기와 사용자 생성 콘텐츠의 접근성 보존하기',
    },
    en: {
      label: '17.3 Editors and user content',
      h1: 'Preserving accessibility in content editors and user-generated content',
    },
  },
  {
    id: 'css-semantics',
    ko: {
      label: '17.4 CSS 표현 변경과 의미',
      h1: 'CSS 생성 콘텐츠 · display: contents 등 표현 변경의 의미 영향 검증하기',
    },
    en: {
      label: '17.4 CSS presentation and meaning',
      h1: 'Verifying how CSS generated content, display: contents, and other presentation changes affect meaning',
    },
  },
];

/** 17.4의 다음 페이지. 18장의 첫 페이지다. */
const afterChapter: Entry = {
  id: 'support-matrix',
  ko: {
    label: '18.1 지원 조합과 판정 기준',
    h1: '지원 조합 · 버전 · 설정 · 과업 · 판정 기준 정하기',
  },
  en: {
    label: '18.1 Support combinations and criteria',
    h1: 'Deciding supported combinations, versions, settings, tasks, and pass criteria',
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

/** 문서 전체의 중복 id와, 실습 틀 안에서 없는 요소를 가리키는 for · aria-describedby · aria-labelledby 수. */
const brokenRelations = (page: Page) =>
  page.evaluate(
    "(() => { const ids = [...document.querySelectorAll('[id]')].map((el) => el.id); const refs = [...document.querySelectorAll('main [data-narration=skip] :is([for], [aria-describedby], [aria-labelledby])')].flatMap((el) => ['for', 'aria-describedby', 'aria-labelledby'].flatMap((name) => (el.getAttribute(name) || '').split(' ').filter(Boolean))); return { duplicates: ids.length - new Set(ids).size, orphans: refs.filter((id) => !document.getElementById(id)).length }; })()",
  ) as Promise<{ duplicates: number; orphans: number }>;

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 17.1 to 17.4 next links have the right name, href, and destination, and 17.4 leads to 18.1`, async ({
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

  test(`${locale}: the menu lists the four chapter 17 pages, marks the current one, and title and lang match`, async ({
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
      await expect(nav.getByRole('link', { name: /^17\./ })).toHaveCount(pages.length);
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
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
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

const hostText = '<a11y-lab-s17-notice> 바깥 문서에서 온 안내 글자';
const boxText = '<input type="checkbox"> S17 알림 받기';

test('17.1 both trees hold a named, described checkbox, and the host adds no role or tab stop', async ({
  page,
}) => {
  await page.goto(url('shadow-dom-boundaries'));
  await expect(observedValue(page, 'host.shadowRoot')).toHaveText('open root 있음');
  const boxes = main(page).getByRole('checkbox', { name: 'S17 알림 받기', exact: true });
  await expect(boxes).toHaveCount(2);
  for (const box of await boxes.all()) {
    await expect(box).toHaveAccessibleDescription('행사 전날 오후 6시에 한 번 보냅니다.');
    await expect(box).not.toBeChecked();
  }
  const host = page.locator('a11y-lab-s17-notice');
  await expect(host).toHaveCount(1);
  await expect(host).not.toHaveAttribute('role');
  await expect(host).not.toHaveAttribute('tabindex');
  await expect(host).toContainText('바깥 문서에서 온 안내 글자');
  // 바깥 문서의 선택자로는 shadow 트리 안의 입력이 잡히지 않는다.
  expect(await page.evaluate("document.querySelectorAll('a11y-lab-s17-notice input').length")).toBe(
    0,
  );
});

test('17.1 Tab in, Space, Tab out, and reverse keep both activeElement readings and the last valid one', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('shadow-dom-boundaries'));
  await expect(observedValue(page, 'host.shadowRoot')).toHaveText('open root 있음');
  const boxes = main(page).getByRole('checkbox', { name: 'S17 알림 받기', exact: true });
  const reset = button(page, '처음 상태로');

  await boxes.first().focus();
  await expect(observedValue(page, '지금: document.activeElement')).toHaveText(boxText);
  await expect(observedValue(page, '지금: host.shadowRoot.activeElement')).toHaveText('null');
  await page.keyboard.press('Space');
  await expect(
    main(page).getByText('일반 문서 트리의 알림 상태: 받음', { exact: true }),
  ).toBeVisible();

  await page.keyboard.press(tab);
  await expect(boxes.nth(1)).toBeFocused();
  await expect(observedValue(page, '지금: document.activeElement')).toHaveText(hostText);
  await expect(observedValue(page, '지금: host.shadowRoot.activeElement')).toHaveText(boxText);
  await expect(observedValue(page, '문서에서 들은 마지막 focusin의 target')).toHaveText(hostText);
  await expect(observedValue(page, '그 이벤트 composedPath()의 첫 항목')).toHaveText(boxText);
  await page.keyboard.press('Space');
  await expect(boxes.nth(1)).toBeChecked();
  await expect(
    main(page).getByText('Shadow 트리의 알림 상태: 받음', { exact: true }),
  ).toBeVisible();

  await page.keyboard.press(tab);
  await expect(reset).toBeFocused();
  await expect(observedValue(page, '지금: host.shadowRoot.activeElement')).toHaveText('null');

  await page.keyboard.press(`Shift+${tab}`);
  await expect(boxes.nth(1)).toBeFocused();
  await expect(observedValue(page, '지금: document.activeElement')).toHaveText(hostText);
  await page.keyboard.press(`Shift+${tab}`);
  await expect(boxes.first()).toBeFocused();
  await expect(observedValue(page, '지금: host.shadowRoot.activeElement')).toHaveText('null');

  // 예제 밖으로 나가면 "지금"은 바뀌고 "마지막"은 예제 안의 값으로 남는다.
  await boxes.nth(1).focus();
  await page.getByRole('heading', { level: 1 }).click();
  await expect(observedValue(page, '예제 안에서의 마지막: document.activeElement')).toHaveText(
    hostText,
  );
  await expect(
    observedValue(page, '예제 안에서의 마지막: host.shadowRoot.activeElement'),
  ).toHaveText(boxText);

  await press(page, reset, 'Enter');
  await expect(boxes.first()).not.toBeChecked();
  await expect(boxes.nth(1)).not.toBeChecked();
  await expect(
    main(page).getByText('Shadow 트리의 알림 상태: 받지 않음', { exact: true }),
  ).toBeVisible();
  await expect(reset).toBeFocused();
});

test('17.1 the English shadow checkbox takes its name and description from the new language', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.goto(url('shadow-dom-boundaries'));
  await expect(observedValue(page, 'host.shadowRoot')).toHaveText('open root present');
  const boxes = main(page).getByRole('checkbox', { name: 'Get S17 reminders', exact: true });
  await expect(boxes).toHaveCount(2);
  await expect(boxes.nth(1)).toHaveAccessibleDescription(
    'Sent once at 6 p.m. the day before the event.',
  );
  await press(page, boxes.nth(1), 'Space');
  await expect(
    main(page).getByText('Reminder state in the shadow tree: on', { exact: true }),
  ).toBeVisible();
});

test('17.1 leaving and coming back keeps one host with one working root and no errors', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('shadow-dom-boundaries'));
  await page.getByRole('navigation', { name: nextNav.ko }).getByRole('link').click();
  await expect(page).toHaveURL(/\/accessibility\/embedded-frames$/);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0].ko.h1);
  await expect(observedValue(page, 'host.shadowRoot')).toHaveText('open root 있음');
  await expect(
    main(page).getByRole('checkbox', { name: 'S17 알림 받기', exact: true }),
  ).toHaveCount(2);
  expect(errors).toEqual([]);
});

const frameItem = '<iframe> S17 행사장 경로 (교육 예시)';

test('17.2 the frame title, the inner document title, and the inner control name are three things', async ({
  page,
}) => {
  await page.goto(url('embedded-frames'));
  const frame = main(page).locator('iframe');
  await expect(frame).toHaveCount(1);
  await expect(frame).toHaveAttribute('title', 'S17 행사장 경로 (교육 예시)');
  await expect(frame).toHaveAttribute('sandbox', '');
  const inner = main(page).frameLocator('iframe');
  await expect(inner.getByRole('heading', { level: 1 })).toHaveText('S17 행사장 오시는 길');
  await expect(inner.locator('html')).toHaveAttribute('lang', 'ko');
  await expect(inner.locator('summary')).toHaveText('지하철역에서 오는 경로');
  // 부모 문서의 스크립트는 안쪽 문서를 읽지 못한다. 위 세 줄은 검사 도구의 권한으로 읽었다.
  await expect(observedValue(page, '부모가 읽은 iframe.contentDocument')).toHaveText(
    'null (부모 스크립트는 읽을 수 없음)',
  );
  await expect(observedValue(page, '예제 안의 iframe 수')).toHaveText('1');
  // 글로 된 같은 경로는 처음부터 본문에 있다.
  const text = main(page).getByRole('region', { name: '글로 된 같은 경로', exact: true });
  await expect(text.getByRole('listitem')).toHaveText([
    '지하철역 2번 출구로 나옵니다.',
    '큰길을 따라 200미터 걷습니다.',
    '파란 건물 3층 동쪽 문으로 들어옵니다.',
  ]);
});

test('17.2 keys move from the link into the frame, open the route, leave to the button, and come back', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('embedded-frames'));
  const skip = main(page).getByRole('link', {
    name: '프레임을 건너뛰고 글로 된 경로 안내로 가기',
    exact: true,
  });
  const remove = button(page, '프레임을 쓸 수 없는 상황 보기');
  const inner = main(page).frameLocator('iframe');
  await expect(inner.locator('summary')).toBeVisible();

  await skip.focus();
  await page.keyboard.press(tab);
  await expect(observedValue(page, '지금: 부모 문서의 document.activeElement')).toHaveText(
    frameItem,
  );
  await expect(inner.locator('li').first()).toBeHidden();
  await page.keyboard.press('Enter');
  await expect(inner.locator('li')).toHaveText([
    '지하철역 2번 출구로 나옵니다.',
    '큰길을 따라 200미터 걷습니다.',
    '파란 건물 3층 동쪽 문으로 들어옵니다.',
  ]);

  await page.keyboard.press(tab);
  await expect(remove).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(observedValue(page, '지금: 부모 문서의 document.activeElement')).toHaveText(
    frameItem,
  );
  await page.keyboard.press(`Shift+${tab}`);
  await expect(skip).toBeFocused();
});

test('17.2 removing the frame keeps focus on the button, leaves the text route, and retry brings one frame back', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('embedded-frames'));
  const text = main(page).getByRole('region', { name: '글로 된 같은 경로', exact: true });

  for (let round = 0; round < 2; round += 1) {
    await press(page, button(page, '프레임을 쓸 수 없는 상황 보기'), 'Enter');
    await expect(main(page).locator('iframe')).toHaveCount(0);
    await expect(
      main(page).getByText('경로 프레임을 표시할 수 없습니다 (교육 예시).', { exact: true }),
    ).toBeVisible();
    await expect(
      main(page).getByText(
        '상태: 경로 프레임을 제거했습니다. 아래 글로 된 경로는 그대로 쓸 수 있습니다.',
        { exact: true },
      ),
    ).toBeVisible();
    await expect(observedValue(page, '부모가 읽은 iframe.contentDocument')).toHaveText(
      '프레임 없음',
    );
    await expect(button(page, '프레임 다시 시도')).toBeFocused();
    await expect(text.getByRole('listitem')).toHaveCount(3);

    await page.keyboard.press('Enter');
    await expect(main(page).locator('iframe')).toHaveCount(1);
    await expect(
      main(page).getByText('상태: 경로 프레임을 표시하고 있습니다.', { exact: true }),
    ).toBeVisible();
    await expect(button(page, '프레임을 쓸 수 없는 상황 보기')).toBeFocused();
    await expect(main(page).frameLocator('iframe').getByRole('heading', { level: 1 })).toHaveText(
      'S17 행사장 오시는 길',
    );
  }
  expect(errors).toEqual([]);
});

test('17.2 the skip link goes to the text route, and the English frame has its own language and titles', async ({
  page,
}) => {
  await page.goto(url('embedded-frames'));
  await press(
    page,
    main(page).getByRole('link', {
      name: '프레임을 건너뛰고 글로 된 경로 안내로 가기',
      exact: true,
    }),
    'Enter',
  );
  await expect(page).toHaveURL(/#s17-route-text$/);
  await expect(
    main(page).getByRole('heading', { name: '글로 된 같은 경로', exact: true }),
  ).toBeInViewport();

  await useLocale(page, 'en');
  await page.goto(url('embedded-frames'));
  await expect(main(page).locator('iframe')).toHaveAttribute(
    'title',
    'S17 venue route (teaching example)',
  );
  const inner = main(page).frameLocator('iframe');
  await expect(inner.locator('html')).toHaveAttribute('lang', 'en');
  await expect(inner.getByRole('heading', { level: 1 })).toHaveText('Getting to the S17 venue');
  await expect(
    main(page).getByRole('region', { name: 'The same route in text', exact: true }),
  ).toBeVisible();
});

test('17.3 an empty text alternative blocks the preview, returns to the field, and connects the error', async ({
  page,
}) => {
  await page.goto(url('editor-and-user-content'));
  const alt = field(page, '대체 텍스트');
  await expect(field(page, '공지 제목 (필수)')).toHaveValue('S17 준비물 안내');
  await expect(field(page, '준비물 (한 줄에 하나) (필수)')).toHaveValue('신분증\n노트북');
  await expect(main(page).getByText('아직 발행본이 없습니다.', { exact: true })).toBeVisible();

  await press(page, button(page, '미리보기'), 'Enter');
  await expect(alt).toBeFocused();
  await expect(alt).toHaveAttribute('aria-invalid', 'true');
  await expect(alt).toHaveAccessibleDescription(
    /정보를 전달하는 이미지에는 대체 텍스트가 필요합니다\. 적거나, 쓰임을 장식으로 바꿔 주세요\.$/,
  );
  await expect(main(page).getByRole('heading', { name: '미리보기 (아직 발행 전)' })).toHaveCount(0);

  // 제목도 비우면 첫 오류 칸은 제목이다.
  await field(page, '공지 제목 (필수)').fill('');
  await press(page, button(page, '미리보기'), 'Enter');
  await expect(field(page, '공지 제목 (필수)')).toBeFocused();
  await expect(field(page, '공지 제목 (필수)')).toHaveAccessibleDescription(
    '공지 제목을 적어 주세요.',
  );
});

test('17.3 edit, preview, publish, cancel, decorative publish, and repeat keep one published copy with real structure', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('editor-and-user-content'));
  const published = main(page).getByRole('region', { name: '발행본 (이 페이지 안)', exact: true });
  const items = field(page, '준비물 (한 줄에 하나) (필수)');

  await press(page, button(page, '설명 제안 넣기'), 'Enter');
  await expect(field(page, '대체 텍스트')).toHaveValue('행사장 입구는 3층 동쪽 문입니다.');
  await field(page, '대체 텍스트').fill('입구는 3층 동쪽 문');
  await press(page, button(page, '미리보기'), 'Enter');
  const previewTitle = main(page).getByRole('heading', {
    name: '미리보기 (아직 발행 전)',
    exact: true,
  });
  await expect(previewTitle).toBeFocused();
  await expect(main(page).getByText('아직 발행본이 없습니다.', { exact: true })).toBeVisible();

  // 편집으로 돌아가도 초안은 그대로이고 발행본은 없다.
  await press(page, button(page, '편집으로 돌아가기'), 'Enter');
  await expect(button(page, '미리보기')).toBeFocused();
  await expect(field(page, '대체 텍스트')).toHaveValue('입구는 3층 동쪽 문');

  await press(page, button(page, '미리보기'), 'Enter');
  await press(page, button(page, '이 페이지 안에서 발행'), 'Enter');
  await expect(
    main(page).getByRole('heading', { name: '발행본 (이 페이지 안)', exact: true }),
  ).toBeFocused();
  await expect(main(page).getByRole('status')).toHaveText('발행했습니다. 1번째 발행본입니다.');
  await expect(published.getByRole('heading', { level: 4 })).toHaveText('S17 준비물 안내');
  await expect(published.getByRole('listitem')).toHaveText(['신분증', '노트북']);
  await expect(published.locator('img')).toHaveAttribute('alt', '입구는 3층 동쪽 문');
  await expect(observedValue(page, '제목 요소')).toHaveText('h4 “S17 준비물 안내”');
  await expect(observedValue(page, '목록 항목 수')).toHaveText('2');
  await expect(observedValue(page, '이미지의 alt 속성')).toHaveText('alt="입구는 3층 동쪽 문"');
  await expect(observedValue(page, '문서의 h1 수')).toHaveText('1');
  await expect(main(page).getByText('초안 상태: 발행본과 같음', { exact: true })).toBeVisible();

  // 초안을 고치고 취소하면 발행본은 그대로이고 초안이 발행본으로 돌아온다.
  await items.fill('신분증\n노트북\n충전기');
  await expect(
    main(page).getByText('초안 상태: 발행본과 다름 (발행 전)', { exact: true }),
  ).toBeVisible();
  await expect(published.getByRole('listitem')).toHaveCount(2);
  await press(page, button(page, '변경 취소'), 'Enter');
  await expect(items).toHaveValue('신분증\n노트북');
  await expect(published.getByRole('listitem')).toHaveCount(2);
  await expect(main(page).getByRole('status')).toHaveText('초안을 발행본으로 되돌렸습니다.');
  await expect(button(page, '변경 취소')).toBeFocused();

  // 장식으로 바꿔 발행하면 빈 alt가 남고 정보는 문장으로 들어간다.
  await main(page)
    .getByRole('radio', { name: '장식임: 입구 위치를 본문 문장으로 적음', exact: true })
    .check();
  await press(page, button(page, '미리보기'), 'Enter');
  await press(page, button(page, '이 페이지 안에서 발행'), 'Enter');
  await expect(published.locator('img')).toHaveAttribute('alt', '');
  await expect(published.getByText('입구는 3층 동쪽 문입니다.', { exact: true })).toBeVisible();
  await expect(observedValue(page, '이미지의 alt 속성')).toHaveText('alt="" (빈 값)');

  // 그대로 다시 발행해도 겹쳐 생기지 않는다.
  await press(page, button(page, '미리보기'), 'Enter');
  await press(page, button(page, '이 페이지 안에서 발행'), 'Enter');
  await expect(main(page).getByRole('status')).toHaveText('발행했습니다. 3번째 발행본입니다.');
  await expect(published.getByRole('heading', { level: 4 })).toHaveCount(1);
  await expect(published.getByRole('list')).toHaveCount(1);
  await expect(published.getByRole('listitem')).toHaveCount(2);
  await expect(published.locator('img')).toHaveCount(1);
  await expect(published.getByText('발행 횟수: 3', { exact: true })).toBeVisible();

  // 쓰임을 되돌리면 앞서 적은 대체 텍스트가 남아 있다.
  await main(page)
    .getByRole('radio', { name: '정보를 전달함: 입구 위치를 이 이미지로 알림', exact: true })
    .check();
  await expect(field(page, '대체 텍스트')).toHaveValue('입구는 3층 동쪽 문');
  await expect(published.locator('img')).toHaveAttribute('alt', '');
  expect(errors).toEqual([]);
});

test('17.3 the English editor publishes the same structure', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('editor-and-user-content'));
  await press(page, button(page, 'Insert a suggested description'), 'Enter');
  await press(page, button(page, 'Preview'), 'Enter');
  await press(page, button(page, 'Publish inside this page'), 'Enter');
  const published = main(page).getByRole('region', {
    name: 'Published copy (inside this page)',
    exact: true,
  });
  await expect(published.getByRole('heading', { level: 4 })).toHaveText('What to bring to S17');
  await expect(published.getByRole('listitem')).toHaveText(['Photo ID', 'Laptop']);
  await expect(published.locator('img')).toHaveAttribute(
    'alt',
    'The venue entrance is the east door on the third floor.',
  );
  await expect(main(page).getByRole('status')).toHaveText(
    'Published. This is published copy number 1.',
  );
});

test('17.4 the status stays in document text, and the toggle changes only the decorative mark', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url('css-semantics'));
  const decor = main(page).getByRole('checkbox', { name: '장식 기호 표시', exact: true });
  const body = main(page).getByText(
    '이 예시의 상태를 글로 적으면: S17 참가 신청은 접수 마감입니다.',
    { exact: true },
  );

  await expect(body).toBeVisible();
  await expect(observedValue(page, '생성 콘텐츠 판의 textContent')).toHaveText('S17 참가 신청');
  await expect(observedValue(page, '문서 텍스트 판의 textContent')).toHaveText(
    'S17 참가 신청 접수 마감',
  );
  await expect(observedValue(page, '생성 콘텐츠 판의 ::after content')).toContainText('접수 마감');
  await expect(observedValue(page, '생성 콘텐츠 판의 ::before content')).toHaveText('none');
  await expect(observedValue(page, '문서 텍스트 판의 ::after content')).toHaveText('none');

  for (let round = 0; round < 2; round += 1) {
    await press(page, decor, 'Space');
    await expect(decor).toBeChecked();
    await expect(observedValue(page, '생성 콘텐츠 판의 ::before content')).toContainText('◆');
    await expect(observedValue(page, '생성 콘텐츠 판의 textContent')).toHaveText('S17 참가 신청');
    await expect(observedValue(page, '문서 텍스트 판의 textContent')).toHaveText(
      'S17 참가 신청 접수 마감',
    );
    await expect(body).toBeVisible();
    await page.keyboard.press('Space');
    await expect(decor).not.toBeChecked();
    await expect(observedValue(page, '생성 콘텐츠 판의 ::before content')).toHaveText('none');
  }
  expect(errors).toEqual([]);
});

test('17.4 changing only the list display keeps the DOM and changes the boxes as written', async ({
  page,
}) => {
  await page.goto(url('css-semantics'));
  const list = main(page).locator('ul[aria-label="S17 준비물 (교육 예시)"]');
  const choose = (name: string) => main(page).getByRole('radio', { name, exact: true }).check();
  const expected: [string, string, string, string][] = [
    ['contents', 'contents', '0', '1'],
    ['none', 'none', '0', '0'],
    ['기본값', 'block', '1', '1'],
  ];

  await expect(observedValue(page, 'ul의 계산된 display')).toHaveText('block');
  for (let round = 0; round < 2; round += 1) {
    for (const [name, display, own, first] of expected) {
      await choose(name);
      await expect(main(page).getByText(`지금 적용: ${name}`, { exact: true })).toBeVisible();
      await expect(observedValue(page, 'DOM의 ul 수 / li 수')).toHaveText('1 / 3');
      await expect(observedValue(page, 'ul의 계산된 display')).toHaveText(display);
      await expect(observedValue(page, 'ul 자신의 박스 수')).toHaveText(own);
      await expect(observedValue(page, '첫 li의 박스 수')).toHaveText(first);
      await expect(list.locator('li')).toHaveText(['신분증', '노트북', '충전기']);
    }
  }
  await choose('contents');
  await expect(list.locator('li').first()).toBeVisible();
  await choose('none');
  await expect(list.locator('li').first()).toBeHidden();
});

test('17.4 the final task has two cases with seven named cells each and a solution, in both languages', async ({
  page,
}) => {
  await page.goto(url('css-semantics'));
  await expect(
    main(page).getByRole('heading', {
      level: 2,
      name: '최종 과업: S17 공지가 사라진 경계 찾기',
    }),
  ).toBeVisible();
  for (const scene of [
    '사례 1: 발행본에서 사라진 대체 텍스트',
    '사례 2: 프레임 안 경로를 읽을 수 없다는 제보',
  ]) {
    const group = main(page).getByRole('group', { name: scene, exact: true });
    await expect(group.getByRole('textbox')).toHaveCount(7);
    await expect(group.getByRole('textbox', { name: `${scene} — 재검사 조건` })).toHaveCount(1);
    await group.getByText(`풀이 보기 — ${scene}`, { exact: true }).click();
    const solution = group.getByRole('table', { name: `풀이 (교육 예시) — ${scene}` });
    await expect(solution.getByRole('row')).toHaveCount(8);
    await expect(solution.getByRole('row').nth(7)).toContainText('배제할 다른 원인');
  }

  await useLocale(page, 'en');
  await page.goto(url('css-semantics'));
  const group = main(page).getByRole('group', {
    name: 'Case 2: a report that the route inside the frame cannot be read',
    exact: true,
  });
  await expect(group.getByRole('textbox')).toHaveCount(7);
  await group
    .getByText(
      'Show the solution — Case 2: a report that the route inside the frame cannot be read',
      { exact: true },
    )
    .click();
  await expect(group.getByRole('table').getByRole('row')).toHaveCount(8);
});

test('17.4 has one next-page link, and it leads to 18.1', async ({ page }) => {
  await page.goto(url('css-semantics'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3].ko.h1);
  const next = page.getByRole('navigation', { name: nextNav.ko }).getByRole('link');
  await expect(next).toHaveCount(1);
  await expect(next).toHaveAccessibleName(escaped(afterChapter.ko.label));
  await expect(next).toHaveAttribute('href', url(afterChapter.id));
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${url(afterChapter.id)}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(afterChapter.ko.h1);
});

test('17.1 and 17.2 in landscape with forced colors and large text keep the independent roots usable and in view', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('css-semantics'));
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '크게', exact: true }).click();
  await page.emulateMedia({ forcedColors: 'active' });
  await page.setViewportSize({ width: 844, height: 390 });
  const pageOverflow = () =>
    page.evaluate(
      "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
    );
  const outline = () =>
    page.evaluate(
      '(() => { let el = document.activeElement; while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement; return getComputedStyle(el).outlineStyle; })()',
    );

  await page.goto(url('shadow-dom-boundaries'));
  await expect(page.locator('html')).toHaveAttribute('data-font-size', 'lg');
  const inside = page.locator('a11y-lab-s17-notice').getByRole('checkbox');
  await expect(inside).toHaveCount(1);
  await inside.focus();
  await expect(inside).toBeInViewport();
  await page.keyboard.press('Space');
  await expect(inside).toBeChecked();
  // shadow root 안에는 문서의 전역 초점 스타일이 닿지 않는다. 엔진이 그린 값을 관찰로 남긴다.
  test.info().annotations.push({
    type: 'observation',
    description: `outline-style of the focused checkbox inside the shadow root: ${await outline()}`,
  });
  expect(await pageOverflow()).toBe(false);

  await page.goto(url('embedded-frames'));
  const skip = main(page).getByRole('link', {
    name: '프레임을 건너뛰고 글로 된 경로 안내로 가기',
    exact: true,
  });
  const inner = main(page).frameLocator('iframe');
  await expect(inner.locator('summary')).toBeVisible();
  await skip.focus();
  await page.keyboard.press(tab);
  await expect(main(page).locator('iframe')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(inner.locator('li')).toHaveCount(3);
  // 프레임 안 문서는 별도 루트다. 안쪽 가로 넘침과 초점 표시는 엔진이 준 값을 관찰로 남긴다.
  test.info().annotations.push({
    type: 'observation',
    description: `inner document: ${await inner
      .locator('summary')
      .evaluate(
        "(el) => 'overflow-x ' + (el.ownerDocument.documentElement.scrollWidth > el.ownerDocument.documentElement.clientWidth) + ', summary outline-style ' + getComputedStyle(el).outlineStyle",
      )}`,
  });
  await page.keyboard.press(tab);
  const remove = button(page, '프레임을 쓸 수 없는 상황 보기');
  await expect(remove).toBeFocused();
  await expect(remove).toBeInViewport();
  expect(await pageOverflow()).toBe(false);
});
