import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const settingsCode = `test('theme choice persists across reload', async ({ page }) => {
  await page.goto('/accessibility/intro');

  await page.getByRole('button', { name: '설정', exact: true }).click();
  await page.getByRole('button', { name: '라이트', exact: true }).click();

  await expect(page.locator('html')).toHaveClass('light');

  await page.reload();

  await expect(page.locator('html')).toHaveClass('light');
});`;

const content = {
  ko: {
    intro:
      '같은 설정 버튼을 세 단계에서 봅니다. 단계가 올라갈수록 실제 사용에 가까워지고, 확인할 것이 더해집니다.',
    caption: '세 단계에서 더 확인할 것',
    head: ['단계', '여는 것', '확인되는 것', '아직 확인되지 않은 것'],
    rows: [
      [
        '하나의 변형',
        '스토리 하나 (예: TogglesTheme)',
        '그 args에서의 역할 · 이름 · 상태, play가 거친 마지막 화면의 규칙 검사',
        '다른 언어 · 테마 · 폭, 다른 컴포넌트와 함께 놓였을 때',
      ],
      [
        '조합',
        '같은 스토리를 언어 · 테마 · 좁은 폭을 바꿔서',
        '긴 번역에서의 줄바꿈, 두 테마의 대비, 좁은 폭에서의 넘침',
        '실제 라우팅, 쿠키, 페이지의 제목 구조와 초점 순서',
      ],
      [
        '실제 소비 화면',
        'Next 앱의 실제 페이지 (예: /accessibility/intro)',
        '설정이 새로고침 뒤에도 유지되는지, 페이지 전체에서의 Tab 순서',
        '보조기술의 전달, 실제 사용자의 과업 완료',
      ],
    ],
    after:
      '이 저장소의 Storybook 설정은 스토리를 테마 · 언어 · 글자 크기 · 모션 · 글꼴 provider로 감쌉니다. 그런데 기본값이 앱과 같지는 않습니다. 스토리의 기본 테마는 라이트이고, 앱의 기본 테마는 다크입니다. 그래서 스토리 하나의 대비 검사 결과를 앱의 기본 화면의 결과로 옮겨 적지 않습니다.',
    settingsLabel: 'settings.spec.ts: 실제 화면에서 새로고침 뒤 유지 확인 (이 저장소)',
    compare:
      '스토리의 play와 이 검사는 같은 버튼을 누르지만 보는 것이 다릅니다. play는 버튼의 aria-pressed를 보고, 이 검사는 시작하기 페이지에서 html 요소의 클래스가 새로고침 뒤에도 남는지를 봅니다. 두 검사는 서로를 대신하지 못합니다.',
    calloutTitle: '스토리의 링크는 대역입니다',
    callout:
      '이 저장소의 Storybook은 next/link를 단순한 a 요소로 바꿔 끼웁니다. 그래서 스토리에서 링크가 그려지는 것은 확인되지만, basePath가 붙은 실제 주소와 페이지 이동은 확인되지 않습니다.',
  },
  en: {
    intro:
      'Look at the same settings button at three stages. Each stage up is closer to real use and adds things to confirm.',
    caption: 'What more to confirm at three stages',
    head: ['Stage', 'What is opened', 'What is confirmed', 'What is still unconfirmed'],
    rows: [
      [
        'One variant',
        'One story (for example TogglesTheme)',
        'Role, name, and state for those args; a rule check of the last screen play reached',
        'Other languages, themes, and widths; being placed with other components',
      ],
      [
        'Combination',
        'The same story with language, theme, and narrow width changed',
        'Wrapping with long translations, contrast in both themes, overflow at a narrow width',
        'Real routing, cookies, the page’s heading structure and focus order',
      ],
      [
        'Real consumer screen',
        'A real page of the Next app (for example /accessibility/intro)',
        'Whether a setting stays after reload, Tab order across the whole page',
        'What assistive technology conveys, task completion by real users',
      ],
    ],
    after:
      'The Storybook configuration in this repository wraps stories in theme, language, text size, motion, and font providers. But the defaults are not the same as the app’s. A story’s default theme is light, and the app’s default theme is dark. So do not copy the contrast result of one story as the result of the app’s default screen.',
    settingsLabel:
      'settings.spec.ts: confirming persistence after reload on a real screen (this repository)',
    compare:
      'The story’s play and this check press the same button but look at different things. play looks at the button’s aria-pressed, and this check looks at whether the class on the html element remains after a reload on the getting-started page. Neither check can stand in for the other.',
    calloutTitle: 'A link in a story is a stand-in',
    callout:
      'Storybook in this repository swaps next/link for a plain a element. So a story confirms that a link is rendered, but not the real address with the basePath or the page navigation.',
  },
};

export const StagesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.stages.id}>
      <DocH2 {...toc.stages} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <CodeBlock label={c.settingsLabel} code={settingsCode} />
      <p>{c.compare}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
