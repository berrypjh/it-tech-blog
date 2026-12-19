import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const repoCode = `import { expect, test } from '@playwright/test';
import { getAxeResults, injectAxe } from 'axe-playwright';

test('the S17 mute button has a name', async ({ page }) => {
  await page.goto('/accessibility/axe-playwright-checks');
  await injectAxe(page); // 이 문서에 axe를 넣는다

  const results = await getAxeResults(page, '#s17-mute', {
    runOnly: { type: 'rule', values: ['button-name'] },
  });

  expect(results.violations).toEqual([]);
  // 빈 violations만으로 끝내지 않는다. 그 버튼이 실제로 평가됐는지 본다
  const rule = results.passes.find((result) => result.id === 'button-name');
  expect(rule?.nodes.map((node) => node.target)).toEqual([['#s17-mute']]);
});`;

const officialCode = `import AxeBuilder from '@axe-core/playwright';

const results = await new AxeBuilder({ page }).analyze();`;

const content = {
  ko: {
    intro:
      '과업은 “S17 알림 음소거” 버튼에 이름이 있는지를 실제 브라우저에서 규칙으로 확인하는 것입니다. 검사 코드는 앱이 아니라 테스트 프로젝트에 둡니다. 사용자의 브라우저에는 axe가 실리지 않습니다.',
    predict:
      '먼저 예상해 보세요. 공식 Playwright 문서의 예제 코드를 이 저장소에 그대로 붙이면 돌아갈까요?',
    answer:
      '돌아가지 않습니다. 공식 예제는 @axe-core/playwright 패키지를 쓰고, 이 저장소에는 axe-playwright 2.2.2가 설치되어 있습니다. 이름이 비슷하지만 다른 패키지이고 API가 다릅니다.',
    repoLabel: '이 저장소의 API (axe-playwright 2.2.2)',
    officialLabel: '공식 Playwright 문서의 API (이 저장소에는 설치되어 있지 않음)',
    caption: '세 단계가 하는 일',
    head: ['단계', '하는 일', '주의할 점'],
    rows: [
      [
        'injectAxe(page)',
        'axe-core의 스크립트를 읽어 현재 문서에서 실행합니다',
        '문서에 넣는 것이므로 다른 문서를 열면 다시 넣습니다',
      ],
      [
        'getAxeResults(page, context, options)',
        '문서에서 axe.run을 부르고 결과 객체 전체를 돌려줍니다',
        'context를 주지 않으면 문서 전체를 검사합니다',
      ],
      [
        '결과 해석',
        '네 배열에서 규칙과 대상을 찾아 단언합니다',
        '도구는 결과만 돌려줍니다. 통과 조건은 검사를 쓰는 사람이 정합니다',
      ],
    ],
    after:
      'runOnly로 규칙을 하나만 고르면 다른 규칙은 실행되지 않습니다. 그 검사의 통과는 “이 대상이 이 규칙 하나를 만족한다”는 뜻이고, 페이지가 접근 가능하다는 뜻이 아닙니다.',
    calloutTitle: '설치된 판을 기준으로 씁니다',
    callout:
      '검사 코드를 쓰기 전에 설치된 패키지의 이름과 버전을 확인합니다. 이 페이지의 코드는 axe-playwright 2.2.2의 소스와, 그 패키지가 실어 오는 axe-core 4.11.3의 문서를 기준으로 썼습니다.',
  },
  en: {
    intro:
      'The task is to confirm with a rule, in a real browser, that the “Mute S17 notifications” button has a name. The check code lives in the test project, not in the app. axe is not shipped to the user’s browser.',
    predict:
      'Predict first. If you paste the example code from the official Playwright documentation into this repository, will it run?',
    answer:
      'It will not. The official example uses the @axe-core/playwright package, and this repository has axe-playwright 2.2.2 installed. The names are similar, but they are different packages with different APIs.',
    repoLabel: 'The API in this repository (axe-playwright 2.2.2)',
    officialLabel:
      'The API in the official Playwright documentation (not installed in this repository)',
    caption: 'What the three steps do',
    head: ['Step', 'What it does', 'Watch for'],
    rows: [
      [
        'injectAxe(page)',
        'Reads the axe-core script and runs it in the current document',
        'It goes into a document, so inject again after opening another document',
      ],
      [
        'getAxeResults(page, context, options)',
        'Calls axe.run in the document and returns the whole results object',
        'Without a context it checks the whole document',
      ],
      [
        'Reading the result',
        'Find the rule and the target in the four arrays and assert on them',
        'The tool only returns results. The person writing the check sets the pass condition',
      ],
    ],
    after:
      'Picking a single rule with runOnly means no other rule runs. A pass from that check means “this target satisfies this one rule”, not that the page is accessible.',
    calloutTitle: 'Write against the installed version',
    callout:
      'Before writing check code, confirm the name and version of the installed package. The code on this page is written against the source of axe-playwright 2.2.2 and the documentation of axe-core 4.11.3, which that package brings in.',
  },
};

export const ApiSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.api.id}>
      <DocH2 {...toc.api} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <CodeBlock label={c.repoLabel} code={repoCode} />
      <CodeBlock label={c.officialLabel} code={officialCode} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
