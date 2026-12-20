import { expect, type Page, test, type TestInfo } from '@playwright/test';
import { getAxeResults, injectAxe } from 'axe-playwright';

import { tabKey } from './keys';

/**
 * 23장 검사. 네 페이지가 23.1 → 23.2 → 23.3 → 23.4로 이어지고, 23.4가 과정 전체의 종점이다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 이 검사는 DOM의 글자 · 링크 · 펼침 상태 · 초점만 본다. 듣기 해설과 보조기술이 실제로 무엇을 말하는지, 계획 양식이 적절한지는 사람이 따로 본다.
 * 23.2의 신청 화면 검사는 진입점(booking-entry.ts)이 내보내는 화면에 그대로 적용된다. 학습자가 자기 파일로 바꿔도 기대값은 같다.
 */
type Entry = {
  id: string;
  ko: { label: string; h1: string };
  en: { label: string; h1: string };
};

const pages: Entry[] = [
  {
    id: 'registration-brief',
    ko: {
      label: '23.1 범위와 재현 계획',
      h1: '예약 · 신청 서비스의 접근성 범위와 결함 재현 계획 세우기',
    },
    en: {
      label: '23.1 Scope and reproduction plan',
      h1: 'Setting the accessibility scope and a defect reproduction plan for a booking and registration service',
    },
  },
  {
    id: 'registration-repair',
    ko: {
      label: '23.2 직접 수정과 대안',
      h1: 'React 화면과 콘텐츠의 결함을 수정하고 대안 설명하기',
    },
    en: {
      label: '23.2 Fixing and alternatives',
      h1: 'Fixing defects in a React screen and its content, and explaining the alternatives',
    },
  },
  {
    id: 'registration-evidence',
    ko: {
      label: '23.3 검증과 한계',
      h1: '자동 · 키보드 · 보조기술 검증으로 개선 결과와 한계 증명하기',
    },
    en: {
      label: '23.3 Verification and limits',
      h1: 'Proving the improvement and its limits with automated, keyboard, and assistive technology checks',
    },
  },
  {
    id: 'registration-change',
    ko: {
      label: '23.4 계약 · 회귀 · 새 변경',
      h1: '컴포넌트 계약 · 회귀 테스트 · 미지의 변경 요구까지 완성하기',
    },
    en: {
      label: '23.4 Contract, regression, and a new change',
      h1: 'Completing the component contract, regression tests, and an unknown change request',
    },
  },
];

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const exercise = { ko: '실습', en: 'Exercise' };
const listen = { ko: '이 페이지 듣기', en: 'Listen to this page' };

/** 설정과 같은 경로(쿠키)로 언어를 정한다. 서버는 이 쿠키로 locale을 읽는다. */
const useLocale = (page: Page, locale: 'ko' | 'en') =>
  page.context().addCookies([{ name: 'locale', value: locale, url: 'http://localhost:4001' }]);

const main = (page: Page) => page.getByRole('main');
const section = (page: Page, id: string) => main(page).locator(`section[aria-labelledby="${id}"]`);
const table = (page: Page, name: string) => main(page).getByRole('table', { name, exact: true });

/** 문서 전체의 중복 id 수. */
const duplicateIds = (page: Page) =>
  page.evaluate(
    "(() => { const ids = [...document.querySelectorAll('[id]')].map((el) => el.id); return ids.length - new Set(ids).size; })()",
  ) as Promise<number>;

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

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 23.1 opens directly with its title, eyebrow, menu entry, and listen button, and the next links really move through 23.2 and 23.3 to 23.4, the end point`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const entry = pages[0];
    await page.goto(url(entry.id));
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
    const eyebrow = { ko: '23장 · 1 / 4', en: 'Chapter 23 · 1 of 4' };
    await expect(main(page).getByText(eyebrow[locale], { exact: true })).toBeVisible();
    await expect(
      main(page).getByRole('button', { name: listen[locale], exact: true }),
    ).toBeVisible();

    const nav = page.getByRole('navigation', { name: menu[locale] });
    // 네 페이지가 메뉴에 있고 24장은 없다.
    await expect(nav.getByRole('link', { name: /^23\./ })).toHaveCount(pages.length);
    await expect(nav.getByRole('link', { name: /^24\./ })).toHaveCount(0);
    const current = nav.getByRole('link', { name: entry[locale].label, exact: true });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(current).toHaveAttribute('href', url(entry.id));

    // 23.1에는 실습 틀이 없다. 기록 펼침은 실습으로 세지 않는다.
    await expect(
      main(page)
        .locator('strong')
        .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
    ).toHaveCount(0);
    // 다음 페이지 링크로 실제 문서 이동을 끝까지 한다.
    for (const after of pages.slice(1)) {
      const next = page.getByRole('navigation', { name: nextNav[locale] }).getByRole('link');
      await expect(next).toHaveCount(1);
      await expect(next).toHaveAttribute('href', url(after.id));
      await next.click();
      await expect(page).toHaveURL(new RegExp(`${url(after.id)}$`));
      await expect(page).toHaveTitle(`${after[locale].h1} — A11y Lab`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(after[locale].h1);
      await expect(nav.getByRole('link', { name: /^23\./ })).toHaveCount(pages.length);
      await expect(
        nav.getByRole('link', { name: after[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
      await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1);
    }
    // 23.4가 종점이다. 다음 페이지 탐색이 없다.
    await expect(page.getByRole('navigation', { name: nextNav[locale] })).toHaveCount(0);
  });

  test(`${locale}: 23.1 at 320 CSS pixels has no page-level horizontal scroll, with both records open`, async ({
    page,
  }) => {
    await useLocale(page, locale);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(url('registration-brief'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0][locale].h1);
    const summaries = section(page, 'situation-records').locator('summary');
    await summaries.nth(0).click();
    await summaries.nth(1).click();
    await expect(section(page, 'situation-records').locator('details[open]')).toHaveCount(2);
    const overflow = await page.evaluate(
      "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
    );
    expect(overflow).toBe(false);
  });
}

test('23.1: a direct visit leaves no hydration warning or page error', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
      problems.push(message.text());
  });
  await page.goto(url('registration-brief'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0].ko.h1);
  await expect(page.locator('main#main-content')).toHaveCount(1);
  await page.getByRole('button', { name: '설정', exact: true }).click();
  await expect(page.getByRole('button', { name: '라이트', exact: true })).toBeVisible();
  expect(problems).toEqual([]);
});

test('23.1: unique ids, every TOC link points to one section, and a TOC link moves there', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url('registration-brief'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[0].ko.h1);
  expect(await duplicateIds(page)).toBe(0);
  const toc = page.locator('nav[aria-labelledby="toc-heading"] a');
  await expect(toc).toHaveText([
    '과제 BK-23: 목표와 제보 두 건',
    '상황 기록 두 개 읽기',
    '범위를 정하고 재현 계획 적기',
    '핵심 요약',
    '참고 자료',
  ]);
  for (const id of ['task-brief', 'situation-records', 'scope-and-plan', 'summary', 'references']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await toc.nth(2).click();
  await expect(page).toHaveURL(/#scope-and-plan$/);
  await expect(page.locator('#scope-and-plan')).toBeInViewport();
});

test('23.1: every element the narration points at exists in its section', async ({ page }) => {
  await page.goto(url('registration-brief'));
  // 해설 대본이 가리키는 대상. 대본의 target과 같은 선택자를 이 파일에 따로 적는다.
  const targets: Record<string, string[]> = {
    'task-brief': [':scope > h2', 'table', 'pre'],
    'situation-records': [':scope > h2', 'table', 'details', 'aside'],
    'scope-and-plan': [':scope > h2', 'table', 'pre', 'aside', 'details'],
    summary: [':scope > h2', ':scope > ol > li:nth-child(4)'],
  };
  for (const [id, selectors] of Object.entries(targets)) {
    for (const selector of selectors) {
      await expect(section(page, id).locator(selector).first()).toBeAttached();
    }
  }
  const header = main(page).locator('header');
  await expect(header.locator('h1')).toHaveCount(1);
  await expect(header.locator('#learn-heading')).toHaveCount(1);
  await expect(header.locator('li:nth-child(3)').first()).toBeAttached();
});

test('23.1: the first screen gives the service, the goal, two reports, and starting conditions, and asks to write first', async ({
  page,
}) => {
  await page.goto(url('registration-brief'));
  const brief23 = section(page, 'task-brief');
  await expect(
    table(page, 'BK-23의 서비스와 데이터 (가상)').locator('tbody tr td:first-child'),
  ).toHaveText(['서비스', '한 과정', '회차', '신청자', '신청 방식']);
  const reports = table(page, 'BK-23에 접수된 제보 (가상)').locator('tbody tr');
  await expect(reports).toHaveCount(2);
  await expect(reports.nth(0).locator('td').nth(1)).toHaveText(
    '“오후를 골랐는데 다른 시간이 보여요.”',
  );
  await expect(reports.nth(1).locator('td').nth(1)).toHaveText(
    '“다시 신청하니 처음에 넣은 정보가 사라졌어요.”',
  );
  await expect(brief23).toContainText('오후 2시의 ‘기록 워크숍’ 한 건만 ‘현장’ 방식으로');
  await expect(brief23).toContainText('앞 장에서 적은 내용이 이 페이지로 넘어오지 않습니다');
  // 먼저 적는 네 칸은 비어 있다.
  const first = brief23.locator('pre');
  await expect(first).toHaveCount(1);
  await expect(first).toContainText('| 무엇이 보이면 지금 내 생각을 버릴 것인가 | |');
  // 채점 · 강제 확인 · 입력 양식이 없다.
  await expect(
    main(page).locator('section[aria-labelledby]').locator('form, input, select, textarea'),
  ).toHaveCount(0);
});

test('23.1: nothing on the page names a cause, a criterion for the defects, or a fix before the learner plans', async ({
  page,
}) => {
  await page.goto(url('registration-brief'));
  // 원인 · 기술 · 고칠 곳을 가리키는 낱말. 이 페이지의 본문 · 목차 어디에도 없어야 한다.
  const leaks = [
    '경쟁',
    '낡은 응답',
    '중복 입력',
    'AbortController',
    'aria-live',
    'useState',
    'React',
    '3.3.7',
    '4.1.3',
  ];
  for (const word of leaks) {
    await expect(main(page)).not.toContainText(word);
    await expect(page.locator('nav[aria-labelledby="toc-heading"]')).not.toContainText(word);
  }
  // 원인을 다루는 앞 페이지로 가는 링크를 본문에 두지 않는다.
  for (const id of [
    'stale-responses',
    'optimistic-recovery',
    'multi-step-forms',
    'server-errors',
  ]) {
    await expect(main(page).locator(`a[href$="/${id}"], a[href*="/${id}#"]`)).toHaveCount(0);
  }
  // 보충 링크 세 개는 실제 앵커를 가리킨다.
  for (const href of [
    `${url('barrier-report')}#write-record`,
    `${url('retest-and-platform-reports')}#final-task`,
    `${url('evidence-comparison')}#final-task`,
  ]) {
    await expect(section(page, 'scope-and-plan').locator(`a[href="${href}"]`)).toHaveCount(1);
  }
  // 채운 예는 다른 사건이고, 닫혀 있다.
  const example = section(page, 'scope-and-plan').locator('details');
  await expect(example).toHaveCount(1);
  await expect(example).not.toHaveAttribute('open', '');
  await expect(example.locator('summary')).toHaveText('다른 사건(EVT-17)의 채운 예 보기');
});

test('23.1: the two situation records are closed at first and give their points in order', async ({
  page,
}) => {
  await page.goto(url('registration-brief'));
  const records = section(page, 'situation-records');
  const one = records.getByRole('table', {
    name: '상황 기록 1: 회차 찾기 (가상의 관찰 기록)',
    exact: true,
  });
  const two = records.getByRole('table', {
    name: '상황 기록 2: 신청과 제출 (가상의 관찰 기록)',
    exact: true,
  });
  await expect(records.locator('details')).toHaveCount(2);
  await expect(one).toBeHidden();
  await expect(two).toBeHidden();
  await expect(
    table(page, '두 기록의 공통 조건 (가상)').locator('tbody tr td:first-child'),
  ).toHaveText(['화면 버전', '역할', '데이터', '기기 · 브라우저 · 보조기술']);

  await records.locator('summary').nth(0).click();
  await expect(one.locator('thead th')).toHaveText([
    '시점',
    '한 일 · 일어난 일',
    '그때 화면에 보인 것',
  ]);
  await expect(one.locator('tbody tr td:nth-child(2)')).toHaveText([
    '회차 찾기 화면을 엶',
    '시간대에서 ‘오전’을 고름 (요청 A)',
    '곧바로 ‘오후’를 고름 (요청 B)',
    '요청 B의 결과가 도착함',
    '요청 A의 결과가 도착함',
  ]);
  await expect(one.locator('tbody tr').nth(3).locator('td').nth(2)).toHaveText(
    '시간대 선택: 오후. 목록: R18 오후 2시',
  );
  await expect(one.locator('tbody tr').nth(4).locator('td').nth(2)).toHaveText(
    '시간대 선택: 오후. 목록: R17 오전 10시',
  );

  await records.locator('summary').nth(1).click();
  await expect(two.locator('tbody tr td:nth-child(2)')).toHaveText([
    'R18을 고르고 신청 방식에서 ‘현장’을 고름',
    '검토 화면으로 감',
    '제출함',
    '수정 화면으로 돌아옴',
  ]);
  await expect(two.locator('tbody tr').nth(0).locator('td').nth(2)).toHaveText(
    '회차: R18 오후 2시. 신청 방식: 현장',
  );
  await expect(two.locator('tbody tr').nth(3).locator('td').nth(2)).toHaveText(
    '회차: R18 오후 2시. 신청 방식: 빈칸',
  );
  // 기록은 관찰까지만 적는다.
  await expect(records).toContainText('왜 그렇게 됐는지는 이 기록만으로 알 수 없습니다');
});

test('23.1: the records open and close with the keyboard, keep focus on the summary, and Tab moves between them both ways', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('registration-brief'));
  const records = section(page, 'situation-records');
  const first = records.locator('summary').nth(0);
  const second = records.locator('summary').nth(1);
  const one = records.getByRole('table', {
    name: '상황 기록 1: 회차 찾기 (가상의 관찰 기록)',
    exact: true,
  });

  // 출발점만 정한다. 이 뒤의 조작은 실제 키다.
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(one).toBeVisible();
  await expect(first).toBeFocused();
  await expect(one.locator('tbody tr')).toHaveCount(5);

  // 닫고 다시 열어도 내용이 같고 초점이 남는다.
  await page.keyboard.press('Space');
  await expect(one).toBeHidden();
  await expect(first).toBeFocused();
  await page.keyboard.press('Space');
  await expect(one).toBeVisible();
  await expect(one.locator('tbody tr')).toHaveCount(5);

  // 펼친 표에는 초점을 받는 것이 없다. 다음 정지점은 두 번째 기록이고, 거꾸로도 돌아온다.
  await page.keyboard.press(tab);
  await expect(second).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(first).toBeFocused();
  await expect(one).toBeVisible();
});

test('23.1: the blank plan has two hypotheses with refuting observations, five conditions as run or not run, and no answers', async ({
  page,
}) => {
  await page.goto(url('registration-brief'));
  const plan = section(page, 'scope-and-plan');
  await expect(
    table(page, '범위에서 정할 여섯 가지').locator('tbody tr td:first-child'),
  ).toHaveText([
    '과정의 범위',
    '취소 · 오류 · 재인증 · 이탈',
    '기준과 목표 수준',
    '예외와 제외',
    '환경과 버전',
    '데이터가 없는 환경',
  ]);
  const blank = plan.locator('pre');
  await expect(blank).toHaveCount(1);
  for (const row of [
    '| 과제 번호 | BK-23 |',
    '| 처음 막힌 위치 | |',
    '| 가설 1 | |',
    '| 가설 1을 버리게 할 관찰 | |',
    '| 가설 2 | |',
    '| 가설 2를 버리게 할 관찰 | |',
    '| 좁은 화면 (320 CSS px) | 실행 / 미실행 |',
    '| 키보드만 | 실행 / 미실행 |',
    '| 모바일 터치 | 실행 / 미실행 |',
    '| 실제 보조기술 조합 | 실행 / 미실행 |',
    '| 실패 후 복구 | 실행 / 미실행 |',
    '| 다음 확인 담당 (역할) | |',
  ]) {
    await expect(blank).toContainText(row);
  }

  // 채운 예는 요청한 뒤에만 보이고, BK-23이 아니라 다른 사건이다.
  const example = plan.getByRole('table', {
    name: 'EVT-17의 가설과 반증할 관찰 (가상. BK-23의 답이 아님)',
    exact: true,
  });
  await expect(example).toBeHidden();
  await plan.locator('summary').click();
  await expect(example.locator('tbody tr')).toHaveCount(7);
  await expect(example.locator('tbody tr').nth(6).locator('td')).toHaveText([
    '실제 보조기술 조합',
    '미실행',
  ]);
  await expect(example).not.toContainText('R18');
});

test('23.1: in English the reports, the record order, and the blank plan read the same', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.goto(url('registration-brief'));
  const reports = table(page, 'Reports received for BK-23 (fictional)').locator('tbody tr');
  await expect(reports.nth(0).locator('td').nth(1)).toHaveText(
    '“I chose the afternoon, but a different time is showing.”',
  );
  await expect(reports.nth(1).locator('td').nth(1)).toHaveText(
    '“When I registered again, the information I entered at first was gone.”',
  );
  const records = section(page, 'situation-records');
  await expect(records.locator('summary')).toHaveText([
    'Show situation record 1',
    'Show situation record 2',
  ]);
  await records.locator('summary').nth(0).click();
  await expect(
    records
      .getByRole('table', {
        name: 'Situation record 1: finding a session (fictional observation record)',
        exact: true,
      })
      .locator('tbody tr td:nth-child(2)'),
  ).toHaveText([
    'Opened the session search screen',
    'Chose “Morning” for time of day (request A)',
    'Chose “Afternoon” right away (request B)',
    'The result of request B arrived',
    'The result of request A arrived',
  ]);
  await expect(section(page, 'scope-and-plan').locator('pre')).toContainText(
    '| The observation that would drop hypothesis 2 | |',
  );
});

test('23.1: axe on the situation records with both closed and both open, after each state is known to be rendered', async ({
  page,
}, testInfo) => {
  test.slow();
  await page.goto(url('registration-brief'));
  await injectAxe(page);
  const scope = 'section[aria-labelledby="situation-records"]';
  const records = section(page, 'situation-records');
  const check = async (state: 'closed' | 'open', open: number) => {
    // 대상이 실제로 그 상태로 렌더됐는지 먼저 본다.
    await expect(records.locator('details')).toHaveCount(2);
    await expect(records.locator('details[open]')).toHaveCount(open);

    // 범위: 상황 기록 섹션 하나, 기본 규칙 전체. 문서의 다른 부분과 대비 · 보조기술 결과는 이 검사가 말하지 않는다.
    const results = await getAxeResults(page, scope);
    await attach(
      testInfo,
      `axe-23-1-records-${state}`,
      `details ${state}`,
      `${scope}, default rules`,
      results,
    );
    // 빈 violations만으로 통과시키지 않는다.
    expect(results.passes.length).toBeGreaterThan(0);
    expect(brief(results.violations)).toEqual([]);
  };

  await check('closed', 0);
  await records.locator('summary').nth(0).click();
  await records.locator('summary').nth(1).click();
  await check('open', 2);
});

/**
 * 23.2. 신청 화면의 기대값은 과업 BK-23에서 직접 적은 것이다.
 * 가상 서버의 응답은 조절기 버튼으로 전달하므로 기다리는 시간에 기대지 않는다.
 */
const repair = 'registration-repair';
const R17 = '기록 워크숍 · R17 · 오전 10시';
const R18 = '기록 워크숍 · R18 · 오후 2시';

const reference = (page: Page) => section(page, 'reference-screen');
const button = (page: Page, name: string) =>
  reference(page).getByRole('button', { name, exact: true });
const radio = (page: Page, name: string) =>
  reference(page).getByRole('radio', { name, exact: true });
const step = (page: Page, name: string) =>
  reference(page).getByRole('heading', { name, exact: true });
const status = (page: Page) => reference(page).getByRole('status');
/** 회차 목록에 보이는 선택지의 이름. */
const sessions = (page: Page) =>
  reference(page).getByRole('group', { name: '회차 선택', exact: true }).getByRole('radio');

const openReference = async (page: Page) => {
  await page.goto(url(repair));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[1].ko.h1);
  await reference(page).locator('summary').click();
  await expect(step(page, '1단계: 회차 고르기')).toBeVisible();
};

/** R18을 골라 코드 없는 방법으로 확인하고 3단계에 선다. */
const toMethod = async (page: Page) => {
  await radio(page, R18).check();
  await button(page, '다음').click();
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeFocused();
  await button(page, '코드 없이 확인 (교육용 링크 방식)').click();
  await expect(step(page, '3단계: 신청 방식')).toBeFocused();
};

/** ‘현장’을 골라 4단계에 선다. */
const toReview = async (page: Page) => {
  await toMethod(page);
  await radio(page, '현장').check();
  await button(page, '검토로').click();
  await expect(step(page, '4단계: 검토와 제출')).toBeFocused();
};

/** 첫 제출은 거절되고 같은 내용으로 다시 제출해 5단계에 선다. */
const toDone = async (page: Page) => {
  await toReview(page);
  await button(page, '제출').click();
  await button(page, '제출 응답 전달').click();
  await expect(step(page, '3단계: 신청 방식')).toBeFocused();
  await button(page, '검토로').click();
  await button(page, '제출').click();
  await button(page, '제출 응답 전달').click();
  await expect(step(page, '5단계: 신청 확인')).toBeFocused();
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 23.2 opens directly with its title, eyebrow, one exercise, and the reference screen closed until asked`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const entry = pages[1];
    await page.goto(url(entry.id));
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
    const eyebrow = { ko: '23장 · 2 / 4', en: 'Chapter 23 · 2 of 4' };
    await expect(main(page).getByText(eyebrow[locale], { exact: true })).toBeVisible();
    await expect(
      main(page).getByRole('button', { name: listen[locale], exact: true }),
    ).toBeVisible();
    const nav = page.getByRole('navigation', { name: menu[locale] });
    await expect(nav.getByRole('link', { name: entry[locale].label, exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    // 실습 틀은 참조 화면 하나다.
    await expect(
      main(page)
        .locator('strong')
        .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
    ).toHaveCount(1);

    // 참조 화면과 패치 해설은 열기 전에는 보이지 않는다.
    await expect(main(page).locator('details')).toHaveCount(2);
    await expect(main(page).locator('details[open]')).toHaveCount(0);
    const first = { ko: '1단계: 회차 고르기', en: 'Step 1: Choose a session' };
    const heading = reference(page).getByRole('heading', { name: first[locale], exact: true });
    await expect(heading).toBeHidden();
    await reference(page).locator('summary').click();
    await expect(heading).toBeVisible();
    const names = {
      ko: [R17, R18],
      en: ['Records Workshop · R17 · 10 a.m.', 'Records Workshop · R18 · 2 p.m.'],
    };
    for (const name of names[locale]) {
      await expect(reference(page).getByRole('radio', { name, exact: true })).toBeVisible();
    }
  });

  test(`${locale}: 23.2 at 320 CSS pixels has no page-level horizontal scroll, with the reference screen and patch notes open`, async ({
    page,
  }) => {
    await useLocale(page, locale);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(url(repair));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[1][locale].h1);
    await reference(page).locator('summary').click();
    await section(page, 'patch-notes').locator('summary').click();
    await expect(main(page).locator('details[open]')).toHaveCount(2);
    const overflow = await page.evaluate(
      "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
    );
    expect(overflow).toBe(false);
  });
}

test('23.2: a direct visit and opening the reference screen leave no hydration warning or page error', async ({
  page,
}) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
      problems.push(message.text());
  });
  await openReference(page);
  expect(problems).toEqual([]);
});

test('23.2: unique ids with everything open, the TOC texts, and every narration target', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openReference(page);
  await section(page, 'patch-notes').locator('summary').click();
  expect(await duplicateIds(page)).toBe(0);
  await expect(page.locator('nav[aria-labelledby="toc-heading"] a')).toHaveText([
    '내 수정 먼저: 과업과 절차',
    '참조 화면으로 한 과정 해 보기',
    '패치 해설: 증상에서 검증할 조건까지',
    '단계 변경과 문서 이동, 이 화면이 말하지 않는 것',
    '핵심 요약',
    '참고 자료',
  ]);
  // 해설 대본이 가리키는 대상. 대본의 target과 같은 선택자를 이 파일에 따로 적는다.
  const targets: Record<string, string[]> = {
    'my-fix-first': [':scope > h2', 'table', 'ol', 'pre', 'aside'],
    'reference-screen': [':scope > h2', 'table', 'details'],
    'patch-notes': [':scope > h2', 'details'],
    'steps-and-limits': [':scope > h2', 'table', 'aside'],
    summary: [':scope > h2', ':scope > ol > li:nth-child(5)'],
  };
  for (const [id, selectors] of Object.entries(targets)) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
    for (const selector of selectors) {
      await expect(section(page, id).locator(selector).first()).toBeAttached();
    }
  }
});

test('23.2: the top of the page gives the task, five paths, the procedure, and the one line to change and restore', async ({
  page,
}) => {
  await page.goto(url(repair));
  const fix = section(page, 'my-fix-first');
  await expect(
    table(page, '고친 화면에서 관찰되어야 하는 것 (BK-23, 가상)').locator(
      'tbody tr td:first-child',
    ),
  ).toHaveText([
    '경로 1: 회차 고르기',
    '경로 2: 회차 고르기',
    '경로 3: 신청 방식부터',
    '경로 4: 이어서',
    '경로 5: 신청 확인',
  ]);
  await expect(fix.locator(':scope > ol > li')).toHaveCount(5);
  await expect(fix.locator('pre')).toHaveCount(3);
  await expect(fix.locator('pre').nth(0)).toContainText('pnpm dev:a11y');
  await expect(fix.locator('pre').nth(0)).toContainText(
    'http://localhost:4001/accessibility/registration-repair',
  );
  await expect(fix.locator('pre').nth(1)).toContainText(
    "export { BookingCandidate as Booking } from './BookingMine';",
  );
  await expect(fix.locator('pre').nth(1)).toContainText(
    "export { BookingReference as Booking } from './BookingReference';",
  );
  // 원본이나 다른 변경을 덮는 명령을 안내하지 않는다.
  for (const word of ['git checkout', 'git reset', 'git stash', 'git clean', 'git restore']) {
    await expect(main(page)).not.toContainText(word);
  }
  // 23.1의 계획으로 돌아가는 링크가 있다.
  await expect(
    fix.locator('a[href="/accessibility/registration-brief#scope-and-plan"]'),
  ).toHaveCount(1);
});

test('23.2: the patch notes stay closed until opened with the keyboard', async ({ page }) => {
  await page.goto(url(repair));
  const notes = section(page, 'patch-notes');
  const caption = '세 수정: 증상에서 검증할 조건까지';
  await expect(table(page, caption)).toBeHidden();
  // 듣기 기능이 닫힌 풀이를 읽지 않게 표시돼 있다. 실제로 무엇이 들리는지는 사람이 따로 본다.
  await expect(notes.locator('details')).toHaveAttribute('data-narration', 'skip');
  await notes.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(notes.locator('details')).toHaveAttribute('open', '');
  await expect(table(page, caption).locator('tbody tr')).toHaveCount(3);
  await expect(notes.locator('pre')).toHaveCount(3);
  await page.keyboard.press('Enter');
  await expect(table(page, caption)).toBeHidden();
});

test('23.2: the introduction and the first step name both sessions, and moving on needs a choice', async ({
  page,
}) => {
  await openReference(page);
  const intro = reference(page).getByRole('region', { name: '‘기록 워크숍’ 신청 안내' });
  await expect(intro.getByRole('listitem')).toHaveText([
    '신청 가능 시간: 매일 오전 9시부터 오후 6시까지',
    '접수 조건: 한 사람이 한 회차만 신청할 수 있습니다',
    '두 회차는 이름이 같고 시각이 다릅니다. R17은 오전 10시, R18은 오후 2시입니다',
  ]);
  await expect(radio(page, '전체')).toBeChecked();
  await expect(sessions(page)).toHaveCount(2);
  await expect(radio(page, R17)).not.toBeChecked();
  await expect(radio(page, R18)).not.toBeChecked();
  // 회차 찾기의 버튼은 모두 보이는 글자로 된 이름이 있다.
  await expect(button(page, '전체 보기')).toBeVisible();
  await expect(button(page, '지금 시간대 다시 불러오기')).toBeVisible();
  await expect(status(page)).toHaveCount(1);
  await expect(status(page)).toHaveText('');

  await button(page, '다음').click();
  await expect(status(page)).toHaveText('회차를 먼저 고르세요.');
  await expect(step(page, '1단계: 회차 고르기')).toBeVisible();
  await radio(page, R18).check();
  await expect(reference(page)).toContainText(`선택한 회차: ${R18}`);
});

test('23.2: an empty result, a failed request, and reloading are told in text and keep focus where it was', async ({
  page,
}) => {
  await openReference(page);
  await radio(page, '저녁').check();
  await expect(status(page)).toHaveText('‘저녁’ 결과를 기다리는 중입니다.');
  // 응답 전에는 이전 목록이 남아 있다.
  await expect(sessions(page)).toHaveCount(2);
  await button(page, '요청 A 성공 전달').click();
  await expect(status(page)).toHaveText('‘저녁’에 맞는 회차가 없습니다.');
  await expect(reference(page)).toContainText('조건에 맞는 회차가 없습니다.');
  await expect(sessions(page)).toHaveCount(0);
  // 목록이 바뀌어도 초점은 누른 버튼에 남고, 버튼은 사라지지 않는다.
  await expect(button(page, '요청 A 성공 전달')).toBeFocused();
  await expect(button(page, '요청 A 성공 전달')).toHaveAttribute('aria-disabled', 'true');

  await button(page, '전체 보기').click();
  await expect(radio(page, '전체')).toBeChecked();
  await button(page, '요청 B 실패 전달').click();
  await expect(status(page)).toHaveText('‘전체’ 목록을 불러오지 못했습니다.');
  await expect(reference(page)).toContainText(
    '목록을 불러오지 못했습니다. 다시 불러오거나 다른 시간대를 고르세요.',
  );
  await button(page, '지금 시간대 다시 불러오기').click();
  await button(page, '요청 C 성공 전달').click();
  await expect(status(page)).toHaveText('‘전체’ 결과 2개를 표시했습니다.');
  await expect(sessions(page)).toHaveCount(2);
  // 이미 전달한 요청을 다시 눌러도 바뀌지 않는다.
  await button(page, '요청 A 성공 전달').click();
  await expect(sessions(page)).toHaveCount(2);
  await expect(status(page)).toHaveText('‘전체’ 결과 2개를 표시했습니다.');
});

for (const late of ['성공', '실패']) {
  test(`23.2: when request A (morning) answers with ${late} after request B (afternoon), the filter, list, and status stay B's`, async ({
    page,
  }) => {
    await openReference(page);
    await radio(page, '오전').check();
    await radio(page, '오후').check();
    await expect(reference(page)).toContainText('요청 A (오전): 대기 중');
    await expect(reference(page)).toContainText('요청 B (오후): 대기 중');

    await button(page, '요청 B 성공 전달').click();
    await expect(status(page)).toHaveText('‘오후’ 결과 1개를 표시했습니다.');
    await expect(reference(page)).toContainText('요청 B (오후): 성공 전달함. 화면에 반영');
    await radio(page, R18).check();

    await button(page, `요청 A ${late} 전달`).click();
    await expect(reference(page)).toContainText(
      '요청 A (오전): 전달함. 최신 요청이 아니라 반영 안 함',
    );
    await expect(radio(page, '오후')).toBeChecked();
    await expect(sessions(page)).toHaveCount(1);
    await expect(radio(page, R18)).toBeChecked();
    await expect(radio(page, R17)).toHaveCount(0);
    await expect(status(page)).toHaveText('‘오후’ 결과 1개를 표시했습니다.');
    await expect(reference(page)).not.toContainText('목록을 불러오지 못했습니다');
  });
}

test('23.2: a response that completes after leaving the step changes neither the step, the choice, nor the status', async ({
  page,
}) => {
  await openReference(page);
  await radio(page, R18).check();
  await radio(page, '오전').check();
  await button(page, '다음').click();
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeFocused();
  await button(page, '요청 A 성공 전달').click();
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeVisible();
  await expect(reference(page)).toContainText(`선택한 회차는 그대로입니다: ${R18}`);
  await expect(status(page)).toHaveText('');
  await expect(button(page, '요청 A 성공 전달')).toBeFocused();
});

test('23.2: the teaching code is published, a wrong value is kept and explained, and the keyboard alone reaches step 3', async ({
  page,
  browserName,
}) => {
  await openReference(page);
  await radio(page, R17).focus();
  await page.keyboard.press('ArrowDown');
  await expect(radio(page, R18)).toBeChecked();
  await button(page, '다음').focus();
  await page.keyboard.press('Enter');
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeFocused();
  await expect(reference(page)).toContainText(`선택한 회차는 그대로입니다: ${R18}`);

  const code = reference(page).getByRole('textbox', { name: '교육용 확인 코드', exact: true });
  await page.keyboard.press(tabKey(browserName));
  await expect(code).toBeFocused();
  await expect(code).toHaveAccessibleDescription(
    '교육용 코드는 P03-2323입니다. 복사해 붙여 넣어도 됩니다. 실제 계정이나 비밀번호가 아닙니다.',
  );
  await page.keyboard.type('P03-0000');
  await page.keyboard.press('Enter');
  await expect(code).toHaveAttribute('aria-invalid', 'true');
  await expect(code).toHaveValue('P03-0000');
  await expect(code).toHaveAccessibleDescription(
    /코드가 다릅니다\. 안내된 교육용 코드를 넣어 주세요/,
  );
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeVisible();

  await code.fill('P03-2323');
  await page.keyboard.press('Enter');
  await expect(step(page, '3단계: 신청 방식')).toBeFocused();
  await expect(status(page)).toHaveText('P03으로 확인했습니다.');
  await expect(reference(page)).toContainText(`선택한 회차: ${R18}`);
});

test('23.2: submitting without a method shows a linked error, the link goes to the field, and fixing clears the error', async ({
  page,
}) => {
  await openReference(page);
  await toMethod(page);
  const group = reference(page).getByRole('group', { name: '신청 방식', exact: true });
  const summary = reference(page).getByRole('heading', {
    name: '고칠 곳이 1개 있습니다',
    exact: true,
  });
  await expect(summary).toHaveCount(0);
  await button(page, '검토로').click();
  await expect(step(page, '3단계: 신청 방식')).toBeVisible();
  await expect(summary).toBeVisible();
  // 오류 요약으로 초점이 간다.
  await expect(
    reference(page).locator('div[tabindex="-1"]').filter({ has: summary }),
  ).toBeFocused();
  await expect(group).toHaveAccessibleDescription('신청 방식을 고르세요.');

  await reference(page).getByRole('link', { name: '신청 방식을 고르세요.', exact: true }).click();
  await expect(radio(page, '현장')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(radio(page, '현장')).toBeChecked();
  // 해결된 오류는 요약과 필드 양쪽에서 사라진다.
  await expect(summary).toHaveCount(0);
  await expect(group).toHaveAccessibleDescription('');
  await expect(reference(page).getByText('신청 방식을 고르세요.', { exact: true })).toHaveCount(0);

  await button(page, '검토로').click();
  await expect(step(page, '4단계: 검토와 제출')).toBeFocused();
  await expect(
    reference(page).getByRole('table', { name: '제출할 내용', exact: true }).locator('td'),
  ).toHaveText(['기록 워크숍', R18, '현장', 'P03 (가상)']);
});

test('23.2: session expiry, re-authentication by the other method, and editing keep R18 and the method without re-entry', async ({
  page,
}) => {
  await openReference(page);
  await toReview(page);
  await button(page, '세션 만료 재현').click();
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeFocused();
  await expect(status(page)).toHaveText(
    '세션이 만료됐습니다. 고른 내용은 그대로입니다. 다시 확인해 주세요.',
  );
  await expect(reference(page)).toContainText(`선택한 회차는 그대로입니다: ${R18}`);
  await button(page, '코드 없이 확인 (교육용 링크 방식)').click();
  // 만료된 자리(검토)로 돌아온다.
  await expect(step(page, '4단계: 검토와 제출')).toBeFocused();
  const cells = reference(page)
    .getByRole('table', { name: '제출할 내용', exact: true })
    .locator('td');
  await expect(cells).toHaveText(['기록 워크숍', R18, '현장', 'P03 (가상)']);

  await button(page, '수정').click();
  await expect(step(page, '3단계: 신청 방식')).toBeFocused();
  await expect(radio(page, '현장')).toBeChecked();
  await radio(page, '온라인').check();
  await radio(page, '현장').check();
  await button(page, '검토로').click();
  await expect(cells).toHaveText(['기록 워크숍', R18, '현장', 'P03 (가상)']);
});

test('23.2: repeated submits while waiting add no request, the rejection keeps the draft, and the retry confirms R18 once', async ({
  page,
}) => {
  await openReference(page);
  await toReview(page);
  await expect(reference(page)).toContainText('보낸 제출 요청: 0건');
  await button(page, '제출').click();
  await expect(status(page)).toHaveText('제출 요청을 보냈습니다. 응답을 기다립니다.');
  await expect(reference(page)).toContainText('보낸 제출 요청: 1건');
  await expect(button(page, '제출')).toHaveAttribute('aria-disabled', 'true');
  await button(page, '제출').click();
  await button(page, '제출').click();
  await expect(status(page)).toHaveText('이미 제출 중입니다. 새 요청을 만들지 않았습니다.');
  await expect(reference(page)).toContainText('보낸 제출 요청: 1건');
  await expect(button(page, '제출 응답 전달')).toHaveCount(1);

  // 첫 제출은 거절된다. 수정 화면으로 돌아와도 넣은 내용이 그대로다.
  await button(page, '제출 응답 전달').click();
  await expect(step(page, '3단계: 신청 방식')).toBeFocused();
  await expect(status(page)).toHaveText(
    '신청을 접수하지 못했습니다. 넣은 내용은 그대로입니다. 검토한 뒤 다시 제출해 주세요.',
  );
  await expect(radio(page, '현장')).toBeChecked();
  await expect(reference(page)).toContainText(`선택한 회차: ${R18}`);
  // 응답은 한 번만 전달된다.
  await expect(button(page, '제출 응답 전달')).toHaveCount(0);

  await button(page, '검토로').click();
  await expect(
    reference(page).getByRole('table', { name: '제출할 내용', exact: true }).locator('td'),
  ).toHaveText(['기록 워크숍', R18, '현장', 'P03 (가상)']);
  await button(page, '제출').click();
  await expect(reference(page)).toContainText('보낸 제출 요청: 2건');
  await button(page, '제출 응답 전달').click();
  await expect(step(page, '5단계: 신청 확인')).toBeFocused();
  await expect(status(page)).toHaveText('신청이 확정됐습니다.');
  await expect(reference(page)).toContainText('확정: R18 1건, R17 0건');
  await expect(reference(page).getByText(`${R18} · 현장 · P03`, { exact: true })).toHaveCount(1);
  await expect(reference(page)).toContainText('보낸 제출 요청: 2건');
});

test('23.2: dismissing the cancel dialog keeps R18 and returns to its button, repeatedly, and confirming leaves none and moves to the list title', async ({
  page,
}) => {
  await openReference(page);
  await toDone(page);
  const dialog = reference(page).getByRole('dialog', { name: '신청을 취소할까요?', exact: true });
  const keep = dialog.getByRole('button', { name: '취소하지 않고 닫기', exact: true });

  // Escape로 닫기.
  await button(page, '신청 취소').focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(`취소할 신청: ${R18} (현장)`);
  await expect(keep).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(button(page, '신청 취소')).toBeFocused();
  await expect(reference(page)).toContainText('확정: R18 1건, R17 0건');

  // 버튼으로 닫기. 다시 열어도 같다.
  await page.keyboard.press('Enter');
  await expect(keep).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(button(page, '신청 취소')).toBeFocused();
  await expect(reference(page)).toContainText('확정: R18 1건, R17 0건');
  await expect(status(page)).toHaveText('신청이 확정됐습니다.');

  // 확정.
  await page.keyboard.press('Enter');
  await dialog.getByRole('button', { name: '신청 취소 확정', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(reference(page)).toContainText('확정: R18 0건, R17 0건');
  await expect(reference(page)).toContainText('신청 내역이 없습니다.');
  await expect(status(page)).toHaveText('신청을 취소했습니다.');
  await expect(button(page, '신청 취소')).toHaveCount(0);
  await expect(
    reference(page).getByRole('heading', { name: '신청 내역', exact: true }),
  ).toBeFocused();
});

test('23.2: declining to start over keeps the progress, confirming or reloading returns to the first step', async ({
  page,
}) => {
  await openReference(page);
  await toMethod(page);
  await radio(page, '현장').check();
  const dialog = reference(page).getByRole('dialog', {
    name: '처음부터 다시 할까요?',
    exact: true,
  });
  await button(page, '처음부터 다시').click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: '그대로 두고 닫기', exact: true }).click();
  await expect(button(page, '처음부터 다시')).toBeFocused();
  await expect(step(page, '3단계: 신청 방식')).toBeVisible();
  await expect(radio(page, '현장')).toBeChecked();

  await button(page, '처음부터 다시').click();
  await dialog.getByRole('button', { name: '처음부터 다시 시작', exact: true }).click();
  await expect(step(page, '1단계: 회차 고르기')).toBeFocused();
  await expect(radio(page, R18)).not.toBeChecked();
  await expect(reference(page)).toContainText('보낸 목록 요청이 없습니다.');

  // 단계는 문서 안에서만 바뀐다. 주소는 그대로이고, 새로 고치면 처음 상태다.
  await radio(page, R18).check();
  await button(page, '다음').click();
  await expect(step(page, '2단계: 교육용 본인 확인')).toBeFocused();
  await expect(page).toHaveURL(new RegExp(`${url(repair)}$`));
  await page.reload();
  await expect(main(page).locator('details[open]')).toHaveCount(0);
  await reference(page).locator('summary').click();
  await expect(step(page, '1단계: 회차 고르기')).toBeVisible();
  await expect(radio(page, R18)).not.toBeChecked();
});

test('23.2: axe on the reference screen at the first step, with the method error, confirmed, and with the cancel dialog open', async ({
  page,
}, testInfo) => {
  test.slow();
  await openReference(page);
  await injectAxe(page);
  const scope = 'section[aria-labelledby="reference-screen"]';
  const check = async (state: string) => {
    // 범위: 참조 화면 섹션 하나, 기본 규칙 전체. 대비의 실제 인상과 보조기술 결과는 이 검사가 말하지 않는다.
    const results = await getAxeResults(page, scope);
    await attach(testInfo, `axe-23-2-${state}`, state, `${scope}, default rules`, results);
    // 빈 violations만으로 통과시키지 않는다.
    expect(results.passes.length).toBeGreaterThan(0);
    expect(brief(results.violations)).toEqual([]);
  };

  // 대상이 실제로 그 상태로 렌더됐는지 먼저 본다.
  await expect(sessions(page)).toHaveCount(2);
  await check('step-1');

  await toMethod(page);
  await button(page, '검토로').click();
  await expect(
    reference(page).getByRole('heading', { name: '고칠 곳이 1개 있습니다', exact: true }),
  ).toBeVisible();
  await check('step-3-error');

  await radio(page, '현장').check();
  await button(page, '검토로').click();
  await button(page, '제출').click();
  await button(page, '제출 응답 전달').click();
  await button(page, '검토로').click();
  await button(page, '제출').click();
  await button(page, '제출 응답 전달').click();
  await expect(step(page, '5단계: 신청 확인')).toBeFocused();
  await check('confirmed');
  await button(page, '신청 취소').click();
  await expect(
    reference(page).getByRole('dialog', { name: '신청을 취소할까요?', exact: true }),
  ).toBeVisible();
  await check('cancel-dialog');
});

test('23.2: the first step has three buttons, counted by role before any name is used, and each has a name', async ({
  page,
}) => {
  await openReference(page);
  // 이름으로 찾기 전에 영역과 역할 · 개수를 먼저 본다. 이름이 빈 버튼도 여기서 세어진다.
  const region = reference(page).getByRole('region', { name: '1단계: 회차 고르기', exact: true });
  await expect(region).toHaveCount(1);
  const buttons = region.getByRole('button');
  await expect(buttons).toHaveCount(3);
  for (const index of [0, 1, 2]) {
    await expect(buttons.nth(index)).toHaveAccessibleName(/\S/);
  }
  // 그다음 이름을 따로 본다.
  await expect(buttons.nth(0)).toHaveAccessibleName('전체 보기');
  await expect(buttons.nth(1)).toHaveAccessibleName('지금 시간대 다시 불러오기');
  await expect(buttons.nth(2)).toHaveAccessibleName('다음');
  await expect(region.getByRole('radio')).toHaveCount(6);
});

/** 23.3. 기록 양식이 비어 있는지와 판정 경계의 글만 본다. 양식에 무엇을 적을지는 사람이 본다. */
const evidence = 'registration-evidence';

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 23.3 opens directly with its title and eyebrow, has no exercise, and stays inside 320 CSS pixels`, async ({
    page,
  }) => {
    await useLocale(page, locale);
    await page.setViewportSize({ width: 320, height: 800 });
    const entry = pages[2];
    await page.goto(url(entry.id));
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
    const eyebrow = { ko: '23장 · 3 / 4', en: 'Chapter 23 · 3 of 4' };
    await expect(main(page).getByText(eyebrow[locale], { exact: true })).toBeVisible();
    await expect(
      main(page)
        .locator('strong')
        .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
    ).toHaveCount(0);
    await section(page, 'evidence-record').locator('summary').click();
    await expect(main(page).locator('details[open]')).toHaveCount(1);
    const overflow = await page.evaluate(
      "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
    );
    expect(overflow).toBe(false);
  });
}

test('23.3: unique ids, the TOC texts, every narration target, and no hydration warning', async ({
  page,
}) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
      problems.push(message.text());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url(evidence));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[2].ko.h1);
  expect(await duplicateIds(page)).toBe(0);
  await expect(page.locator('nav[aria-labelledby="toc-heading"] a')).toHaveText([
    '증거 기록: 누가 어디서 무엇을 확인했나',
    '검사 두 개: 규칙 검사와 행동 검사',
    '키보드와 실제 보조기술 기록',
    '판정과 한계를 보고서로 잇기',
    '핵심 요약',
    '참고 자료',
  ]);
  const targets: Record<string, string[]> = {
    'evidence-record': [':scope > h2', 'table', 'pre', 'details'],
    'two-checks': [':scope > h2', 'table', 'aside'],
    'keyboard-and-at': [':scope > h2', 'table', 'pre', 'aside'],
    'report-and-limits': [':scope > h2', 'table', 'pre', 'aside'],
    summary: [':scope > h2', ':scope > ol > li:nth-child(5)'],
  };
  for (const [id, selectors] of Object.entries(targets)) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
    for (const selector of selectors) {
      await expect(section(page, id).locator(selector).first()).toBeAttached();
    }
  }
  expect(problems).toEqual([]);
});

test('23.3: the record forms are blank, the worked example opens by keyboard, and the three targets stay apart', async ({
  page,
}) => {
  await page.goto(url(evidence));
  const record = section(page, 'evidence-record');
  await expect(
    table(page, '확인한 대상 세 가지는 서로 대신할 수 없다').locator('tbody tr td:first-child'),
  ).toHaveText([
    '내 수정본 (작업 사본의 내 파일)',
    '참조 화면 (이 저장소의 기본 화면)',
    '교육용 자료 (본문의 표와 예시 코드)',
  ]);
  // 빈 양식: 값이 채워져 있지 않다.
  const blank = record.locator('pre').first();
  await expect(blank).toContainText('확인한 대상: 내 수정본 / 참조 화면 / 교육용 자료 (하나만)');
  await expect(blank).toContainText('상태: 확인 / 미확인 / 재검증 필요');
  // 작성 예는 열기 전에는 보이지 않는다.
  const example = record.locator('details');
  await expect(example.locator('pre')).toBeHidden();
  await example.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(example.locator('pre')).toContainText('BK23-E-02 (작성 예. 가상의 값)');
  await expect(example.locator('pre')).toContainText('내 수정본에 대한 기록이 아님');

  // 보조기술 기록과 판정 양식도 칸이 비어 있다.
  await expect(section(page, 'keyboard-and-at').locator('pre')).toContainText(
    '| 회차 고르기 | | | | | |',
  );
  await expect(section(page, 'report-and-limits').locator('pre')).toContainText(
    '| 2 | KWCAG 2.2 | | | 충족 / 미충족 / 해당 없음 / 미확인 | |',
  );
  // 입력 양식 · 채점은 없다.
  await expect(main(page).locator('form, input, select, textarea')).toHaveCount(0);
});

test('23.3: the text keeps rule results, task results, and real assistive technology runs apart, and claims no conformance', async ({
  page,
}) => {
  await page.goto(url(evidence));
  await expect(
    table(page, '같은 화면에서 두 검사가 보는 것').locator('tbody tr td:first-child'),
  ).toHaveText(['규칙 검사 (자동 접근성 규칙)', '행동 검사 (과업을 따라 하는 검사)']);
  await expect(table(page, '검사를 쓰는 순서').locator('tbody tr')).toHaveCount(5);
  await expect(table(page, '키보드로 확인할 지점과 기대 (BK-23)').locator('tbody tr')).toHaveCount(
    8,
  );
  await expect(
    table(page, '직접 실행한 기록이 아닌 것').locator('tbody tr td:first-child'),
  ).toHaveText([
    '다른 사람의 녹화',
    'Playwright의 WebKit',
    '접근성 트리 스냅샷',
    '가상으로 적은 음성',
    '당사자의 제보',
  ]);
  const limits = table(page, '기록이 뒷받침하는 문장과 뒷받침하지 않는 문장').locator('tbody tr');
  await expect(limits).toHaveCount(4);
  await expect(limits.nth(1).locator('td').nth(2)).toHaveText('“기준을 충족한다”, “법을 준수한다”');
  // 본문 링크는 실제 앵커로 간다.
  for (const href of [
    '/accessibility/registration-repair#my-fix-first',
    '/accessibility/behavior-tests#path-practice',
    '/accessibility/evidence-management#final-task',
    '/accessibility/keyboard-path-check#final-task',
    '/accessibility/focus-return-paths#final-task',
    '/accessibility/evidence-comparison#final-task',
    '/accessibility/retest-and-platform-reports#final-task',
  ]) {
    await expect(main(page).locator(`a[href="${href}"]`)).toHaveCount(1);
  }
});

/**
 * 23.4. 변경 요청은 열기 전에는 DOM에 없다. 이 검사는 요청이 열리고 닫히는지만 본다.
 * 요청의 요구를 구현해 통과시키는 검사는 학습자가 자기 작업 사본에 쓴다.
 */
const change = 'registration-change';
const cardTitle = {
  ko: {
    a: '변경 요청 CR-A: 검토하는 동안 R18 접수가 마감됨',
    b: '변경 요청 CR-B: 길어진 제목과 뒤바뀐 목록 순서',
  },
  en: {
    a: 'Change request CR-A: R18 closes while it is being reviewed',
    b: 'Change request CR-B: a longer title and a reversed list order',
  },
};
const openCard = {
  ko: { a: '변경 요청 CR-A 열기', b: '변경 요청 CR-B 열기', close: '요청 닫기' },
  en: { a: 'Open change request CR-A', b: 'Open change request CR-B', close: 'Close the request' },
};
/** 요청 안에만 있어야 하는 낱말. 열기 전에는 문서 어디에도 없어야 한다. */
const hidden = {
  ko: ['마감', '뒤바뀐', '길어진', '구술'],
  en: ['R18 closes', 'reversed', 'longer title', 'oral histories'],
};

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 23.4 is the end point, and no request text is anywhere in the document until one is opened by choice`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const entry = pages[3];
    await page.goto(url(entry.id));
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(`${entry[locale].h1} — A11y Lab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry[locale].h1);
    const eyebrow = { ko: '23장 · 4 / 4', en: 'Chapter 23 · 4 of 4' };
    await expect(main(page).getByText(eyebrow[locale], { exact: true })).toBeVisible();
    const nav = page.getByRole('navigation', { name: menu[locale] });
    await expect(nav.getByRole('link', { name: /^23\./ })).toHaveCount(4);
    await expect(nav.getByRole('link', { name: /^24\./ })).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: nextNav[locale] })).toHaveCount(0);
    await expect(
      main(page)
        .locator('strong')
        .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
    ).toHaveCount(1);

    // 열기 전: 제목 · 목차 · 본문 · 버튼 이름 어디에도 요청의 글이 없다.
    const practice = section(page, 'unknown-change');
    await expect(practice.getByRole('button', { name: /CR-[AB]/ })).toHaveCount(2);
    await expect(practice.getByRole('heading', { level: 3 })).toHaveCount(0);
    for (const word of hidden[locale]) {
      await expect(page.locator('body')).not.toContainText(word);
    }

    await practice.getByRole('button', { name: openCard[locale].a, exact: true }).click();
    const title = practice.getByRole('heading', { name: cardTitle[locale].a, exact: true });
    await expect(title).toBeFocused();
    await expect(practice.locator('dl > div')).toHaveCount(8);
    await expect(page.locator('body')).toContainText(hidden[locale][0]);
    // 다른 요청의 글은 여전히 없다.
    await expect(page.locator('body')).not.toContainText(hidden[locale][1]);
  });
}

test('23.4: a request opens and closes by keyboard, returns focus to its button, reopens the same, and switches only by choice', async ({
  page,
  browserName,
}) => {
  await page.goto(url(change));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3].ko.h1);
  const practice = section(page, 'unknown-change');
  const a = practice.getByRole('button', { name: openCard.ko.a, exact: true });
  const b = practice.getByRole('button', { name: openCard.ko.b, exact: true });
  const close = practice.getByRole('button', { name: openCard.ko.close, exact: true });
  const titleA = practice.getByRole('heading', { name: cardTitle.ko.a, exact: true });
  const titleB = practice.getByRole('heading', { name: cardTitle.ko.b, exact: true });
  await expect(practice).toContainText('열린 요청: 없음');
  await expect(a).toHaveAttribute('aria-expanded', 'false');

  await a.focus();
  await page.keyboard.press('Enter');
  await expect(titleA).toBeFocused();
  await expect(a).toHaveAttribute('aria-expanded', 'true');
  await expect(b).toHaveAttribute('aria-expanded', 'false');
  await expect(practice).toContainText('열린 요청: CR-A');
  await expect(practice.locator('dl dt')).toHaveText([
    '현상',
    '제약',
    '사용자 목표',
    '고정한 순서와 데이터',
    '작업 사본에 더할 최소한',
    '먼저 확인할 것',
    '검증을 시작할 곳',
    '이미 지켜진다면',
  ]);
  // 제목 다음 Tab은 요청 안의 닫기 버튼이다.
  await page.keyboard.press(tabKey(browserName));
  await expect(close).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(titleA).toHaveCount(0);
  await expect(a).toBeFocused();
  await expect(practice).toContainText('열린 요청: 없음');
  await expect(page.locator('body')).not.toContainText('마감');

  // 같은 요청을 다시 열면 같은 글이다.
  await page.keyboard.press('Enter');
  await expect(titleA).toBeFocused();
  await expect(practice.locator('dl dd').first()).toHaveText(
    '사용자가 4단계에서 내용을 검토하는 동안 R18의 접수가 마감됩니다.',
  );

  // 다른 요청은 직접 골라야 바뀐다.
  await b.click();
  await expect(titleB).toBeFocused();
  await expect(titleA).toHaveCount(0);
  await expect(practice).toContainText('열린 요청: CR-B');
  await expect(practice.getByRole('heading', { level: 3 })).toHaveCount(1);
  await close.click();
  await expect(b).toBeFocused();

  // 저장하지 않는다. 새로 고치면 닫힌 상태다.
  await a.click();
  await expect(titleA).toBeFocused();
  await page.reload();
  await expect(section(page, 'unknown-change').getByRole('heading', { level: 3 })).toHaveCount(0);
  await expect(section(page, 'unknown-change')).toContainText('열린 요청: 없음');
});

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 23.4 at 320 CSS pixels has no page-level horizontal scroll with each request open`, async ({
    page,
  }) => {
    await useLocale(page, locale);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(url(change));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(pages[3][locale].h1);
    const practice = section(page, 'unknown-change');
    for (const key of ['a', 'b'] as const) {
      await practice.getByRole('button', { name: openCard[locale][key], exact: true }).click();
      await expect(
        practice.getByRole('heading', { name: cardTitle[locale][key], exact: true }),
      ).toBeFocused();
      const overflow = await page.evaluate(
        "[document.documentElement, document.querySelector('main')].some((el) => el.scrollWidth > el.clientWidth)",
      );
      expect(overflow).toBe(false);
    }
  });
}

test('23.4: unique ids with a request open, the TOC texts, every narration target, and no hydration warning', async ({
  page,
}) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && /hydrat|#418|#423|#425/i.test(message.text()))
      problems.push(message.text());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url(change));
  await section(page, 'unknown-change')
    .getByRole('button', { name: openCard.ko.b, exact: true })
    .click();
  await expect(
    section(page, 'unknown-change').getByRole('heading', { name: cardTitle.ko.b, exact: true }),
  ).toBeFocused();
  expect(await duplicateIds(page)).toBe(0);
  await expect(page.locator('nav[aria-labelledby="toc-heading"] a')).toHaveText([
    '신청 부품의 계약 적기',
    '회귀 검사가 결함을 잡는지 입증하기',
    '처음 보는 변경 요청',
    '최종 과업: 새 변경까지 근거로 설명하고 인계하기',
    '핵심 요약',
    '참고 자료',
  ]);
  const targets: Record<string, string[]> = {
    'component-contract': [':scope > h2', 'table', 'pre'],
    'regression-proof': [':scope > h2', 'table', 'pre', 'aside'],
    'unknown-change': [':scope > h2', 'table', 'pre'],
    'final-task': [':scope > h2', 'table', 'pre', 'aside'],
    summary: [':scope > h2', ':scope > ol > li:nth-child(5)'],
  };
  for (const [id, selectors] of Object.entries(targets)) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
    for (const selector of selectors) {
      await expect(section(page, id).locator(selector).first()).toBeAttached();
    }
  }
  expect(problems).toEqual([]);
});

test('23.4: the contract, the regression proof, and the final task give blank forms, eight submissions, and real links back', async ({
  page,
}) => {
  await page.goto(url(change));
  await expect(
    table(page, '회차 선택과 신청 확인의 계약 (BK-23, 가상)').locator('tbody tr td:first-child'),
  ).toHaveText([
    '입력 데이터',
    '이름 · 설명 · 역할',
    '키와 초점',
    '상태',
    '보존',
    '문구 · 테마 · 좁은 폭',
  ]);
  await expect(
    table(page, '회귀 검사를 입증하는 네 단계와 대조군').locator('tbody tr td:first-child'),
  ).toHaveText(['1', '2', '3', '4', '대조']);
  const regression = section(page, 'regression-proof');
  await expect(regression.locator('pre').nth(0)).toContainText('BookingMineBroken.tsx');
  await expect(regression.locator('pre').nth(1)).toContainText(
    '| 3. 결함 하나만 다시 넣음 | | | | |',
  );
  // 원본이나 다른 변경을 덮는 명령을 안내하지 않는다.
  for (const word of ['git checkout', 'git reset', 'git stash', 'git clean', 'git restore']) {
    await expect(main(page)).not.toContainText(word);
  }

  const task = section(page, 'final-task');
  await expect(
    table(page, '여덟 제출물과 검토할 물음').locator('tbody tr td:nth-child(2)'),
  ).toHaveText([
    '범위',
    '최소 재현과 반증',
    '내 React 수정과 대안',
    '자동 · 키보드 전후',
    '실제 데스크톱 · 모바일 보조기술',
    '감사 보고',
    '계약과 회귀',
    '처음 본 변경',
  ]);
  await expect(task.locator('pre')).toContainText('| 8 | 처음 본 변경 | | | |');
  for (const href of [
    '/accessibility/keyboard-path-check#final-task',
    '/accessibility/authentication-paths#synthetic-sign-in',
    '/accessibility/timeouts-and-confirmation#final-task',
    '/accessibility/route-transitions#title-announce-focus',
    '/accessibility/optimistic-recovery#final-task',
    '/accessibility/behavior-tests#path-practice',
    '/accessibility/evidence-management#final-task',
  ]) {
    await expect(task.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
  // 채점 · 완료 표시 · 입력 양식이 없다.
  await expect(main(page).locator('form, input, select, textarea, progress')).toHaveCount(0);
  await expect(main(page)).toContainText('이 페이지에는 채점도 수료 표시도 없습니다.');
});

test('23.4: axe on the change request exercise closed and with each request open, after each state is known to be rendered', async ({
  page,
}, testInfo) => {
  test.slow();
  await page.goto(url(change));
  await injectAxe(page);
  const scope = 'section[aria-labelledby="unknown-change"]';
  const practice = section(page, 'unknown-change');
  const check = async (state: string, headings: number) => {
    // 대상이 실제로 그 상태로 렌더됐는지 먼저 본다.
    await expect(practice.getByRole('button', { name: /CR-[AB]/ })).toHaveCount(2);
    await expect(practice.getByRole('heading', { level: 3 })).toHaveCount(headings);
    // 범위: 변경 요청 섹션 하나, 기본 규칙 전체. 요청의 요구가 구현됐는지는 이 검사가 말하지 않는다.
    const results = await getAxeResults(page, scope);
    await attach(testInfo, `axe-23-4-${state}`, state, `${scope}, default rules`, results);
    expect(results.passes.length).toBeGreaterThan(0);
    expect(brief(results.violations)).toEqual([]);
  };
  await check('closed', 0);
  await practice.getByRole('button', { name: openCard.ko.a, exact: true }).click();
  await check('cr-a-open', 1);
  await practice.getByRole('button', { name: openCard.ko.b, exact: true }).click();
  await check('cr-b-open', 1);
});
