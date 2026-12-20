import { expect, type Page, test, type TestInfo } from '@playwright/test';
import { getAxeResults, injectAxe } from 'axe-playwright';

import { tabKey } from './keys';

/**
 * 22장 네 페이지(22.1~22.4) 검사. 22.4는 23.1로 이어진다.
 * 기대값은 화면 코드에서 가져오지 않고 이 파일에 따로 적는다.
 * 이 검사는 DOM의 글자 · 링크 · 펼침 상태만 본다. 예시 정책이 적절한지는 사람이 따로 검토한다.
 */
type Entry = {
  id: string;
  ko: { label: string; h1: string };
  en: { label: string; h1: string };
};

const pages: Entry[] = [
  {
    id: 'participant-evaluation',
    ko: {
      label: '22.1 당사자와 과업 평가',
      h1: '장애 당사자와 과업을 평가하고 관찰을 개선 요구로 바꾸기',
    },
    en: {
      label: '22.1 Evaluating tasks with users',
      h1: 'Evaluating tasks with disabled people and turning observations into improvement requirements',
    },
  },
  {
    id: 'definition-of-done',
    ko: {
      label: '22.2 완료 기준과 담당자',
      h1: '기획 · 디자인 · 개발 · 배포의 완료 기준과 담당자 정하기',
    },
    en: {
      label: '22.2 Completion criteria and owners',
      h1: 'Setting completion criteria and owners for planning, design, development, and release',
    },
  },
  {
    id: 'procurement-and-claims',
    ko: {
      label: '22.3 외부 서비스와 주장 검토',
      h1: '조달 · 외부 서비스 · 문서 · 접근성 명세와 주장 검토하기',
    },
    en: {
      label: '22.3 External services and claims',
      h1: 'Reviewing procurement, external services, documents, and accessibility statements and claims',
    },
  },
  {
    id: 'feedback-and-change-management',
    ko: {
      label: '22.4 제보 이력과 변경 관리',
      h1: '도움 채널 · 제보 · 개선 이력과 표준 · 플랫폼 변경 관리하기',
    },
    en: {
      label: '22.4 Report history and change management',
      h1: 'Managing help channels, reports, improvement history, and changes in standards and platforms',
    },
  },
];

/** 22.4 다음 페이지. 23장의 나머지는 chapter-23.spec.ts가 본다. */
const after = {
  id: 'registration-brief',
  ko: {
    label: '23.1 범위와 재현 계획',
    h1: '예약 · 신청 서비스의 접근성 범위와 결함 재현 계획 세우기',
  },
  en: {
    label: '23.1 Scope and reproduction plan',
    h1: 'Setting the accessibility scope and a defect reproduction plan for a booking and registration service',
  },
};

const url = (id: string) => `/accessibility/${id}`;
const nextNav = { ko: '다음 페이지', en: 'Next page' };
const menu = { ko: '메뉴', en: 'Menu' };
const exercise = { ko: '실습', en: 'Exercise' };
const listen = { ko: '이 페이지 듣기', en: 'Listen to this page' };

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

/** 표에서 첫 칸이 그 글자인 행. */
const rowOf = (page: Page, caption: string, first: string) =>
  table(page, caption)
    .locator('tbody tr')
    .filter({
      has: page.locator('td:first-child', { hasText: new RegExp(`^${escaped(first).source}$`) }),
    });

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

/** 본문 섹션 안에 조작 요소가 없다. 제목 옆 앵커와 본문 링크는 조작 양식이 아니라 뺀다. */
const expectNoForms = (page: Page) =>
  expect(
    main(page).locator('section[aria-labelledby]').locator('form, button, input, select, textarea'),
  ).toHaveCount(0);

for (const locale of ['ko', 'en'] as const) {
  test(`${locale}: 22.1 to 22.4 next links have the right name, href, and destination, and 22.4 goes on to 23.1`, async ({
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

  test(`${locale}: the menu lists four chapter 22 pages and the 23.1 link, and each title, eyebrow, and listen button matches`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: 1280, height: 900 });
    await useLocale(page, locale);
    const eyebrow = {
      ko: (n: number) => `22장 · ${n} / 4`,
      en: (n: number) => `Chapter 22 · ${n} of 4`,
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
      await expect(nav.getByRole('link', { name: /^22\./ })).toHaveCount(pages.length);
      await expect(
        nav.getByRole('link', { name: after[locale].label, exact: true }),
      ).toHaveAttribute('href', url(after.id));
      await expect(
        nav.getByRole('link', { name: entry[locale].label, exact: true }),
      ).toHaveAttribute('aria-current', 'page');
      // 22장에는 실습이 없다.
      await expect(
        main(page)
          .locator('strong')
          .filter({ hasText: new RegExp(`^${exercise[locale]}$`) }),
      ).toHaveCount(0);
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

test('22.1: three evaluations answer different questions, and the goal-only task gives away nothing', async ({
  page,
}) => {
  await page.goto(url('participant-evaluation'));
  await expect(
    table(page, '세 가지 평가가 답하는 질문').locator('tbody tr td:first-child'),
  ).toHaveText(['사용자 참여 평가', '기준별 평가', '지원 조합 검증']);
  const tasks = table(page, '과업 문장 두 가지').locator('tbody tr');
  await expect(tasks).toHaveCount(2);
  await expect(tasks.nth(0).locator('td').first()).toHaveText('“탭으로 S17 버튼을 찾아보세요.”');
  await expect(tasks.nth(1).locator('td').first()).toHaveText(
    '“선택한 한 회차의 알림만 끄고 그 결과를 확인해 주세요.”',
  );
  await expect(tasks.nth(1).locator('td').nth(1)).toHaveText('목표만 알려 줌');
  await expect(main(page).getByText('한 사람은 한 사람입니다', { exact: true })).toBeVisible();
  await expect(
    main(page).locator(`a[href="${url('retest-and-platform-reports')}#final-task"]`),
  ).toHaveCount(1);
});

test('22.1: refusing a recording keeps the participant in with an alternative, and no sign-up or consent screen exists', async ({
  page,
}) => {
  await page.goto(url('participant-evaluation'));
  const consent = '동의 전에 알리는 것과 거절 시 대안 (가상의 예시 정책)';
  await expect(table(page, consent).locator('tbody tr')).toHaveCount(8);
  await expect(rowOf(page, consent, '녹음 · 녹화 (별도 동의)').locator('td').nth(2)).toHaveText(
    '거절하면 녹음 없이 손으로 적은 기록만 남김',
  );
  await expect(rowOf(page, consent, '인용 (별도 동의)').locator('td').nth(2)).toHaveText(
    '거절하면 인용하지 않고 요약만 씀',
  );
  await expect(rowOf(page, consent, '자발성').locator('td').nth(2)).toHaveText(
    '서비스 이용과 사례비에 영향 없음',
  );
  const plan = '참여 계획 (가상의 예시 정책)';
  await expect(rowOf(page, plan, '모집과 설명').locator('td').nth(1)).toContainText(
    '진단서나 실명을 요구하지 않음',
  );
  await expect(rowOf(page, plan, '중단 시 처리').locator('td').nth(1)).toHaveText(
    '참여자가 그만두겠다고 하면 이유를 묻지 않고 멈춤. 그때까지의 자료를 어떻게 할지 참여자가 정함',
  );
  await expect(rowOf(page, plan, '사례비와 비용').locator('td').nth(1)).toContainText(
    '중단해도 지급함',
  );
  await expectNoForms(page);
});

test('22.1: one fictional observation becomes two hypotheses, a neutral question, a condition, and a recheck', async ({
  page,
}) => {
  await page.goto(url('participant-evaluation'));
  const section = main(page).locator('section[aria-labelledby="observation-to-requirement"]');
  await expect(section).toContainText('가상 관찰: “행의 제목으로 돌아가 두 버튼을 비교했다.”');
  await expect(section.locator('pre')).toContainText('| 가능한 가설 2 | |');
  const record = '관찰에서 개선 요구까지 (가상의 채운 예)';
  await expect(table(page, record).locator('tbody tr td:first-child')).toHaveText([
    '과업 문장 (목표만)',
    '관찰 (본 것만)',
    '참여자의 전략',
    '결과 (성공 / 도움 필요 / 중단)',
    '관찰자 개입',
    '가능한 가설 1',
    '가능한 가설 2',
    '중립 후속 질문',
    '관찰할 수 있는 개선 조건',
    '다른 조건에서 재확인',
  ]);
  // 재방문만으로 실패를 단정하지 않는다. 결과 칸은 정해 두지 않았다.
  await expect(
    rowOf(page, record, '결과 (성공 / 도움 필요 / 중단)').locator('td').nth(1),
  ).toContainText('이 예에서는 정하지 않음');
});

test('22.1: in English the refusal alternatives read the same', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('participant-evaluation'));
  const consent =
    'What is told before consent, and the alternative on refusal (fictional example policy)';
  await expect(
    rowOf(page, consent, 'Audio or video recording (separate consent)').locator('td').nth(2),
  ).toHaveText('On refusal, only handwritten notes are kept, with no recording');
});

test('22.2: the handover table has one decision owner per stage, and each completion condition feeds the next stage', async ({
  page,
}) => {
  await page.goto(url('definition-of-done'));
  const handover = table(page, 'F-01 수정의 제품 단위 인수표 (가상의 예시 정책)');
  await expect(handover.locator('thead th')).toHaveText([
    '단계',
    '결정권자 (1명)',
    '실행자 · 검토자',
    '들어오는 근거',
    '완료 조건',
    '보류 시 조치',
    '다음 인계처',
  ]);
  await expect(handover.locator('tbody tr td:first-child')).toHaveText([
    '기획',
    '디자인',
    '개발',
    '검증',
    '배포',
  ]);
  await expect(handover.locator('tbody tr td:nth-child(2)')).toHaveText([
    '제품 책임자',
    '디자인 책임자',
    '개발 책임자',
    '접근성 담당',
    '배포 책임자',
  ]);
  await expect(handover.locator('tbody tr td:nth-child(7)')).toContainText([
    '디자인',
    '개발',
    '검증',
    '배포',
    '운영',
  ]);
  await expect(
    main(page).locator(`a[href="${url('ownership-and-regression')}#who-owns-what"]`),
  ).toHaveCount(1);
});

test('22.2: a blocked essential path stops the release, a verified alternative is conditional, and the failure stays', async ({
  page,
}) => {
  await page.goto(url('definition-of-done'));
  const scenarios = '같은 수정, 두 시나리오 (가상의 예시 정책)';
  await expect(rowOf(page, scenarios, '판단').locator('td')).toHaveText([
    '판단',
    '출시 중단',
    '조건부 출시',
  ]);
  await expect(rowOf(page, scenarios, '대안').locator('td').nth(1)).toHaveText('없음');
  await expect(rowOf(page, scenarios, '근거').locator('td').nth(2)).toContainText(
    '실패한 검사는 그대로 실패로 남김',
  );
  await expect(
    table(page, '시나리오 2의 조건부 기록 (가상의 채운 예)').locator('tbody tr td:first-child'),
  ).toHaveText([
    '승인 역할',
    '남는 영향',
    '대안의 유효성',
    '만료일',
    '재검증 담당',
    '만료 후 조치',
  ]);
  await expect(
    main(page).getByText('유예는 실패를 지우지 않습니다', { exact: true }),
  ).toBeVisible();
});

test('22.2: an expired deferral is blocking, a missing owner falls to the decision owner, and diverging assessments reset the alternative', async ({
  page,
}) => {
  await page.goto(url('definition-of-done'));
  const section = main(page).locator('section[aria-labelledby="hard-cases"]');
  await expect(section.getByRole('heading', { level: 3, name: '풀이', exact: true })).toBeVisible();
  const solution = '세 경우의 상태와 다음 조치';
  await expect(rowOf(page, solution, '기한만 넘긴 상태').locator('td').nth(1)).toContainText(
    '차단. “조건부”가 아님',
  );
  await expect(rowOf(page, solution, '기한만 넘긴 상태').locator('td').nth(2)).toContainText(
    '조용히 연장하지 않음',
  );
  await expect(rowOf(page, solution, '담당 부재').locator('td').nth(1)).toContainText(
    '소유자 없는 위험',
  );
  await expect(rowOf(page, solution, '엇갈린 평가').locator('td').nth(1)).toContainText(
    '미확인으로 돌아감',
  );
  await expectNoForms(page);
});

test('22.2: in English the two scenario judgments are reachable at 320 CSS pixels', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('definition-of-done'));
  const scenarios = 'The same fix, two scenarios (fictional example policy)';
  await expect(rowOf(page, scenarios, 'Judgment').locator('td')).toHaveText([
    'Judgment',
    'Stop the release',
    'Conditional release',
  ]);
  const solution = main(page).getByRole('heading', { level: 3, name: 'Solution', exact: true });
  await solution.scrollIntoViewIfNeeded();
  await expect(solution).toBeVisible();
});

test('22.3: five review stages, and the supplier report matches the real integration on nothing', async ({
  page,
}) => {
  await page.goto(url('procurement-and-claims'));
  await expect(
    table(page, '외부 서비스 검토의 다섯 단계 (가상의 예시 정책)').locator(
      'tbody tr td:first-child',
    ),
  ).toHaveText([
    '구매 전 요구',
    '공급자 자료 · 데모',
    '실제 연동 인수',
    '계약상 개선 · 통지 · 재검증',
    '대체 경로와 종료 기준',
  ]);
  await expect(
    main(page).locator(`a[href="${url('embedded-frames')}#responsibility"]`),
  ).toHaveCount(1);

  const scope = '공급자 보고서의 범위와 실제 연동의 대조 (가상)';
  await expect(table(page, scope).locator('tbody tr td:nth-child(4)')).toHaveText([
    '불일치',
    '불일치',
    '불일치',
    '미확인',
    '미확인',
    '불일치',
    '미확인',
    '불일치',
    '불일치',
  ]);
  await expect(rowOf(page, scope, '대상').locator('td').nth(1)).toHaveText(
    '공급자 본사 웹사이트의 신청 화면',
  );
  await expect(rowOf(page, scope, '버전').locator('td')).toHaveText([
    '버전',
    '이전 버전',
    '현행 버전',
    '불일치',
  ]);
  await expect(rowOf(page, scope, '제외').locator('td').nth(1)).toContainText('PDF 문서');
  await expect(table(page, '실제 연동에서 직접 확인할 조건').locator('tbody tr')).toHaveCount(7);
  await expect(
    main(page).getByText('공급자의 답변은 한 가지 근거입니다', { exact: true }),
  ).toBeVisible();
});

test('22.3: a template is not a report, the blanket sentence is rewritten with scope and limits, and a claim needs five components', async ({
  page,
}) => {
  await page.goto(url('procurement-and-claims'));
  const documents = '여섯 가지 문서의 목적';
  await expect(rowOf(page, documents, 'VPAT').locator('td').nth(3)).toHaveText(
    '서식 자체는 아무 결과도 말하지 않음',
  );
  await expect(rowOf(page, documents, '공개 접근성 안내문').locator('td').nth(3)).toHaveText(
    '기술 평가나 적합성 선언이 아님',
  );
  const section = main(page).locator('section[aria-labelledby="statements-and-claims"]');
  await expect(section.locator('pre').nth(0)).toHaveText(
    '이 서비스는 모든 사용자가 이용할 수 있습니다.',
  );
  const grounded = section.locator('pre').nth(1);
  for (const part of ['평가 범위와 평가일', '알려진 한계', '대안', '회신 경로']) {
    await expect(grounded).toContainText(part);
  }
  await expect(grounded).toContainText('인증이나 법적 적합 선언이 아닙니다');
  await expect(
    table(page, 'WCAG 2.2 적합성 주장의 필수 구성 요소 (5.3.1)').locator('tbody tr'),
  ).toHaveCount(5);
  await expect(section).toContainText('적합성 주장이 필수가 아니라고');
  await expectNoForms(page);
});

test('22.3: in English the scope comparison reads the same', async ({ page }) => {
  await useLocale(page, 'en');
  await page.goto(url('procurement-and-claims'));
  const scope = 'The scope of the supplier report against the real integration (fictional)';
  await expect(rowOf(page, scope, 'Version').locator('td')).toHaveText([
    'Version',
    'The previous version',
    'The current version',
    'Mismatch',
  ]);
  await expect(table(page, scope).locator('tbody tr td:nth-child(4)')).toHaveText([
    'Mismatch',
    'Mismatch',
    'Mismatch',
    'Unknown',
    'Unknown',
    'Mismatch',
    'Unknown',
    'Mismatch',
    'Mismatch',
  ]);
});

test('22.4: consistent help is about relative order, not a duty to add a channel, and a new version is a signal', async ({
  page,
}) => {
  await page.goto(url('feedback-and-change-management'));
  const help = '3.2.6 Consistent Help (Level A)가 묻는 것과 묻지 않는 것';
  await expect(rowOf(page, help, '요구하는 것').locator('td').nth(1)).toContainText(
    '같은 상대적 순서',
  );
  await expect(rowOf(page, help, '요구하지 않는 것').locator('td').nth(1)).toContainText(
    '도움 수단을 제공하는 것 자체',
  );
  await expect(rowOf(page, help, '예외').locator('td').nth(1)).toHaveText('사용자가 시작한 변경');
  await expect(
    main(page).getByText('여기서부터는 서비스 설계 제안입니다', { exact: true }),
  ).toBeVisible();

  await expect(
    table(page, '변경 기록 (가상의 채운 예. 판본과 날짜는 실제 변경에서 채움)').locator(
      'tbody tr td:first-child',
    ),
  ).toHaveText([
    '표준 개정',
    '브라우저 · 운영체제 · 보조기술의 새 버전',
    '외부 위젯 업데이트',
    '공용 컴포넌트 변경',
  ]);
  const signal = '재검토 신호와 관찰된 재발';
  await expect(rowOf(page, signal, '재검토 신호').locator('td').nth(3)).toContainText('그대로');
  await expect(rowOf(page, signal, '관찰된 재발').locator('td').nth(3)).toHaveText('다시 엶');
});

test('22.4: the final task keeps unresolved, fix confirmed, closed, and reopened apart from receipt to reopening', async ({
  page,
}) => {
  await page.goto(url('feedback-and-change-management'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  await expect(section.getByRole('heading', { level: 2 })).toContainText(
    '최종 과업: EVT-17을 접수하고, 회신한 뒤 변경으로 재발했을 때 다시 열기',
  );
  const states = '이 기록의 상태 낱말 (예시 정책)';
  await expect(table(page, states).locator('tbody tr td:first-child')).toHaveText([
    '접수',
    '확인 중',
    '미해결',
    '수정 확인',
    '종료',
    '재개',
  ]);
  await expect(rowOf(page, states, '수정 확인').locator('td').nth(2)).toHaveText(
    '코드를 바꾸기만 한 상태',
  );
  await expect(rowOf(page, states, '종료').locator('td').nth(2)).toContainText('무응답');
  await expect(rowOf(page, states, '재개').locator('td').nth(2)).toHaveText(
    '새 버전이 나오기만 한 상태',
  );

  await expect(section.locator('pre').nth(0)).toContainText('| 다음 안내일 | |');
  const timeline = table(page, 'EVT-17 시간순 기록 (가상의 작성본)');
  await expect(timeline.locator('tbody tr')).toHaveCount(7);
  await expect(timeline.locator('tbody tr td:nth-child(2)')).toHaveText([
    '접수',
    '접수',
    '확인 중',
    '미해결',
    '미해결',
    '수정 확인 → 종료',
    '재개',
  ]);
  await expect(section.locator('pre').nth(1)).toContainText('제보 번호는 EVT-17입니다');
  await expect(section.locator('pre').nth(2)).toContainText('아직 확인하지 못한 것');

  const cases = '일곱 가지 경우의 처리';
  await expect(table(page, cases).locator('tbody tr')).toHaveCount(7);
  await expect(rowOf(page, cases, '재현이 안 됨').locator('td').nth(2)).toContainText(
    '상태는 확인 중',
  );
  await expect(rowOf(page, cases, '제보한 사람이 답이 없음').locator('td').nth(1)).toHaveText(
    '무응답을 해결로 보고 닫음',
  );
  // 문의 폼이나 발송 기능이 없다.
  await expectNoForms(page);
});

test('22.4: the before-and-after record opens and closes by keyboard, keeps focus on its summary, and keeps old evidence', async ({
  page,
  browserName,
}) => {
  const tab = tabKey(browserName);
  await page.goto(url('feedback-and-change-management'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  const details = section.locator('details');
  const summary = details.locator('summary');
  const record = details.getByRole('table', { name: 'EVT-17 기록: 종료 시점과 재개 시점' });
  await expect(details).toHaveCount(1);
  await expect(summary).toHaveText('변경 전후 기록 보기');
  await expect(record).toBeHidden();

  // 앞의 설명 문단은 펼치지 않아도 읽을 수 있다.
  await expect(section).toContainText('재개할 때 기존 칸을 덮어쓰지 않습니다');

  // 출발점만 정한다. 이 뒤의 조작은 실제 키다.
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(record).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(record.locator('tbody tr')).toHaveCount(6);
  await expect(record.locator('tbody tr').nth(0).locator('td')).toHaveText([
    '상태',
    '종료',
    '재개',
  ]);
  await expect(record.locator('tbody tr').nth(2).locator('td').nth(1)).toContainText('(보존)');
  await expect(record.locator('tbody tr').nth(2).locator('td').nth(2)).toContainText(
    '보존한 기록에 더해',
  );

  // 닫고 다시 열어도 같은 내용이고 초점이 남는다.
  await page.keyboard.press('Space');
  await expect(record).toBeHidden();
  await expect(summary).toBeFocused();
  await page.keyboard.press('Space');
  await expect(record).toBeVisible();
  await expect(record.locator('tbody tr')).toHaveCount(6);

  // 펼친 표에는 초점을 받는 것이 없다. Tab으로 떠났다가 Shift+Tab으로 같은 자리에 돌아온다.
  await page.keyboard.press(tab);
  await expect(summary).not.toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(summary).toBeFocused();
  await expect(record).toBeVisible();
});

test('22.4: axe on the final task with the record closed and open, after each state is known to be rendered', async ({
  page,
}, testInfo) => {
  test.slow();
  await page.goto(url('feedback-and-change-management'));
  await injectAxe(page);
  const scope = 'section[aria-labelledby="final-task"]';
  const details = main(page).locator(`${scope} details`);
  const record = details.getByRole('table', { name: 'EVT-17 기록: 종료 시점과 재개 시점' });
  const check = async (state: 'closed' | 'open') => {
    // 대상이 실제로 그 상태로 렌더됐는지 먼저 본다.
    await expect(record).toBeVisible({ visible: state === 'open' });
    await expect(table(page, '일곱 가지 경우의 처리').locator('tbody tr')).toHaveCount(7);

    // 범위: 최종 과업 섹션 하나, 기본 규칙 전체. 문서의 다른 부분과 대비 · 보조기술 결과는 이 검사가 말하지 않는다.
    const results = await getAxeResults(page, scope);
    await attach(
      testInfo,
      `axe-22-4-record-${state}`,
      `details ${state}`,
      `${scope}, default rules`,
      results,
    );
    // 표가 실제로 평가됐어야 한다. 빈 violations만으로 통과시키지 않는다.
    expect(results.passes.length).toBeGreaterThan(0);
    expect(brief(results.violations)).toEqual([]);
  };

  await check('closed');
  await details.locator('summary').click();
  await check('open');
});

test('22.4: a TOC link moves to the final task and the URL keeps the hash', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url('feedback-and-change-management'));
  const link = page.locator('nav[aria-labelledby="toc-heading"] a[href="#final-task"]');
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/#final-task$/);
  await expect(page.locator('#final-task')).toBeInViewport();
  // 본문은 main#main-content 안에서 스크롤된다.
  expect(
    await page.evaluate("document.querySelector('main#main-content').scrollTop"),
  ).toBeGreaterThan(0);
});

test('22.4: in English the final task and the record are reachable at 320 CSS pixels', async ({
  page,
}) => {
  await useLocale(page, 'en');
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('feedback-and-change-management'));
  const section = main(page).locator('section[aria-labelledby="final-task"]');
  await expect(
    table(page, 'State words of this record (example policy)').locator('tbody tr td:first-child'),
  ).toHaveText(['Received', 'Checking', 'Unresolved', 'Fix confirmed', 'Closed', 'Reopened']);
  const summary = section.locator('details summary');
  await summary.scrollIntoViewIfNeeded();
  await summary.click();
  const record = section.getByRole('table', {
    name: 'EVT-17 record: at closing and at reopening',
  });
  await expect(record).toBeVisible();
  await expect(record.locator('tbody tr').first().locator('td')).toHaveText([
    'State',
    'Closed',
    'Reopened',
  ]);
});
