import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { fixtureCode } from '../../shared/fixtures';
import { getToc } from '../toc';

const locateCode = `const toggle = page.getByRole('button', { name: 'S17 알림 음소거', exact: true });

await expect(toggle).toHaveRole('button');
await expect(toggle).toHaveAccessibleName('S17 알림 음소거');
await expect(toggle).toHaveAttribute('aria-pressed', 'false');
await expect(page.locator('#s17-mute-state')).toHaveText('현재 상태: 음소거 해제');`;

const content = {
  ko: {
    intro:
      '과업은 사용자가 키보드나 클릭으로 S17 알림의 음소거를 켜고 끄는 것입니다. 검사는 이 과업을 사용자와 같은 순서로 따라갑니다. 먼저 버튼을 찾고, 지금 상태를 읽고, 누른 뒤 다시 읽습니다.',
    links: [
      '같은 이름과 상태 변화의 원리는 ',
      '의 설정 화면에서 “알림음 음소거” 버튼으로 다뤘습니다.',
    ],
    predict: '먼저 예상해 보세요. 버튼에 이름이 없다면 아래 코드는 어느 줄에서 멈출까요?',
    codeLabel: '역할 · 이름 · 현재 상태 읽기',
    answer:
      '첫 줄의 locator가 가리키는 요소가 없으므로, 그 locator를 쓰는 첫 단언에서 멈춥니다. 역할과 이름으로 찾는 검사는 이름이 없는 버튼을 찾는 단계에서부터 드러냅니다. Playwright 문서는 역할 locator가 접근성 점검과 적합성 검사를 대신하지 않는다고 함께 적고 있습니다.',
    cLabel: '검사 대상: 고친 버튼 (C)',
    after:
      'C는 네이티브 button의 click 한 경로로 상태를 바꿉니다. 브라우저가 Enter와 Space를 click으로 바꿔 주므로 키 처리기를 따로 달지 않습니다. 키 처리기를 따로 달면 한 번 누를 때 두 번 바뀌는 결함이 생기기 쉽습니다.',
    calloutTitle: '이름은 상태에 따라 바뀌지 않습니다',
    callout:
      'ARIA 작성 안내(APG)의 버튼 패턴은 토글 버튼의 라벨이 상태에 따라 바뀌지 않는 것이 중요하다고 적습니다. 상태는 aria-pressed가 전합니다. 그래서 검사는 두 상태에서 같은 이름으로 버튼을 찾습니다.',
  },
  en: {
    intro:
      'The task is for a user to turn muting of S17 notifications on and off by keyboard or click. The check follows this task in the same order as the user: find the button, read the current state, press, and read again.',
    links: [
      'The same principle of name and state change was covered with the “Mute notification sound” button in the settings screen of ',
      '.',
    ],
    predict: 'Predict first. If the button has no name, on which line will the code below stop?',
    codeLabel: 'Reading role, name, and current state',
    answer:
      'The locator on the first line points at no element, so it stops at the first assertion that uses it. A check that finds by role and name exposes a button with no name at the finding step. The Playwright documentation also notes that role locators do not replace accessibility audits and conformance tests.',
    cLabel: 'Under test: the fixed button (C)',
    after:
      'C changes state through one path, the click of a native button. The browser turns Enter and Space into a click, so no separate key handler is attached. Attaching a separate key handler easily creates a defect where one press changes the state twice.',
    calloutTitle: 'The name does not change with the state',
    callout:
      'The Button Pattern in the ARIA Authoring Practices Guide (APG) says it is critical that the label on a toggle does not change when its state changes. aria-pressed conveys the state. So the check finds the button by the same name in both states.',
  },
};

export const LocateSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.locate.id}>
      <DocH2 {...toc.locate} />
      <p>{c.intro}</p>
      <p>
        {c.links[0]}
        <PageLink locale={locale} id="selection-controls" hash="settings-practice" />
        {c.links[1]}
      </p>
      <p>{c.predict}</p>
      <CodeBlock label={c.codeLabel} code={locateCode} />
      <p>{c.answer}</p>
      <CodeBlock label={c.cLabel} code={fixtureCode.c} tone="good" />
      <p>{c.after}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
