import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const smoke = `const response = await page.goto(\`\${basePath}\${route}\`, { waitUntil: 'domcontentloaded' });

expect(response?.ok()).toBe(true);
await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();`;

const content = {
  ko: {
    intro:
      '“DOM을 읽는 검사”와 “실제 브라우저에서 도는 검사”는 같은 말이 아닙니다. 두 가지는 서로 독립인 차원입니다.',
    caption: '두 차원으로 본 검사의 예',
    head: ['', '실제 브라우저가 아님', '실제 브라우저'],
    rows: [
      [
        'DOM을 읽지 않음',
        '소스 정적 검사. 소스 글자만 봅니다',
        '화면 캡처 비교. 그려진 결과만 봅니다',
      ],
      [
        'DOM을 읽음',
        '모의 DOM에서 도는 컴포넌트 테스트. 역할과 이름은 읽지만 레이아웃과 실제 키 처리는 없습니다',
        'Playwright의 행동 검사와 axe 검사. 실제 엔진의 DOM과 계산 스타일을 읽습니다',
      ],
    ],
    after:
      '그래서 기록에는 “DOM 검사”라고만 적지 않고 어디에서 돌았는지를 함께 적습니다. 실제 브라우저에서 돈 검사도 화면 낭독기가 무엇을 전하는지는 증명하지 않습니다.',
    installedTitle: '설치된 것과 적용된 것',
    installed:
      '이 저장소에는 eslint-plugin-jsx-a11y 6.10.1이 설치되어 있습니다. 그런데 설치된 플러그인의 규칙이 모두 켜져 있는 것은 아닙니다. 12.1의 설정 화면 파일에 실제로 적용된 설정을 출력해 보면 이 플러그인의 규칙 32개가 켜져 있고, 조작 요소에 이름이 있는지 보는 control-has-associated-label은 켜져 있지 않습니다 (2026-12-20에 이 저장소에서 확인한 값). 그래서 이름 없는 아이콘 버튼은 이 저장소의 lint를 통과합니다.',
    printCaption: '한 파일에 실제로 적용된 규칙 보기',
    print: 'pnpm --dir apps/accessibility-zone exec eslint --print-config <파일 경로>',
    smokeTitle: '검사가 증명하는 범위 읽기',
    smokeIntro:
      '이 저장소의 smoke 검사는 모든 페이지를 열어 아래 두 가지만 확인합니다. 응답이 정상인지, 그리고 첫 번째 h1이 보이는지입니다.',
    smokeLabel: 'smoke.spec.ts의 단언 (이 저장소)',
    smokeAfter:
      '이 검사가 통과해도 버튼에 이름이 있는지, 눌렀을 때 상태가 바뀌는지는 알 수 없습니다. 검사를 읽을 때는 단언이 실제로 무엇을 견주는지부터 봅니다.',
  },
  en: {
    intro:
      '“A check that reads the DOM” and “a check that runs in a real browser” are not the same thing. They are two independent dimensions.',
    caption: 'Example checks on two dimensions',
    head: ['', 'Not a real browser', 'Real browser'],
    rows: [
      [
        'Does not read the DOM',
        'Static source check. It only looks at source text',
        'Screenshot comparison. It only looks at the painted result',
      ],
      [
        'Reads the DOM',
        'A component test in a simulated DOM. It reads role and name, with no layout or real key handling',
        'Playwright behavior checks and axe checks. They read the DOM and computed style of a real engine',
      ],
    ],
    after:
      'So a record should say where a check ran, not just “DOM check”. Even a check that ran in a real browser does not prove what a screen reader conveys.',
    installedTitle: 'Installed versus applied',
    installed:
      'This repository has eslint-plugin-jsx-a11y 6.10.1 installed. But not every rule of an installed plugin is enabled. Printing the configuration actually applied to the settings-screen file from 12.1 shows 32 rules of this plugin enabled, and control-has-associated-label, which checks that a control has a name, is not among them (values confirmed in this repository on 2026-12-20). So an icon button with no name passes lint in this repository.',
    printCaption: 'Seeing the rules actually applied to one file',
    print: 'pnpm --dir apps/accessibility-zone exec eslint --print-config <file path>',
    smokeTitle: 'Reading the range a check proves',
    smokeIntro:
      'The smoke check in this repository opens every page and confirms only two things: that the response is OK, and that the first h1 is visible.',
    smokeLabel: 'Assertions in smoke.spec.ts (this repository)',
    smokeAfter:
      'Even when this check passes, you cannot tell whether a button has a name or whether its state changes when pressed. When you read a check, look first at what its assertions actually compare.',
  },
};

export const DimensionsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.dimensions.id}>
      <DocH2 {...toc.dimensions} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocH3>{c.installedTitle}</DocH3>
      <p>{c.installed}</p>
      <CodeBlock label={c.printCaption} code={c.print} />
      <DocH3>{c.smokeTitle}</DocH3>
      <p>{c.smokeIntro}</p>
      <CodeBlock label={c.smokeLabel} code={smoke} />
      <p>{c.smokeAfter}</p>
    </section>
  );
};
