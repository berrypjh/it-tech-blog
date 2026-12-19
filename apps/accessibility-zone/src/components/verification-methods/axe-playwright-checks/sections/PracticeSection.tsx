import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { MuteToggleDemo } from '../../shared/MuteToggleDemo';
import { getToc } from '../toc';

const stateCode = `const toggle = page.getByRole('button', { name: 'S17 알림 음소거', exact: true });
const only = { runOnly: { type: 'rule' as const, values: ['button-name'] } };

// 상태 1: 음소거 해제
await expect(toggle).toHaveAttribute('aria-pressed', 'false');
const before = await getAxeResults(page, '#s17-mute', only);

// 고정 시간을 기다리지 않고, 보이는 결과와 상태를 기다린다
await toggle.click();
await expect(toggle).toHaveAttribute('aria-pressed', 'true');
await expect(page.locator('#s17-mute-state')).toHaveText('현재 상태: 음소거 적용');

// 상태 2: 음소거 적용. 같은 문서이므로 다시 주입하지 않고 다시 검사한다
const after = await getAxeResults(page, '#s17-mute', only);`;

const content = {
  ko: {
    intro:
      'axe는 부른 순간의 문서만 봅니다. 버튼을 누른 뒤에 달라지는 것은 다시 부르기 전에는 검사되지 않습니다. 그래서 상태가 바뀌는 UI는 상태마다 검사합니다.',
    codeLabel: '두 상태를 각각 검사하기',
    before:
      '아래 버튼은 이 페이지의 실제 버튼이고, 테스트가 여는 대상도 이 버튼입니다. 먼저 예상해 보세요. 버튼을 누르면 이름, aria-pressed, 상태 문구 가운데 무엇이 바뀌고 무엇이 그대로일까요?',
    instructions:
      '“S17 알림 음소거”를 클릭하거나 Enter · Space로 눌러, 아래 값이 어떻게 바뀌는지 비교하세요.',
    solution: [
      '이름은 두 상태에서 “S17 알림 음소거”로 같습니다. aria-pressed가 false에서 true로 바뀌고, 보이는 상태 문구가 “음소거 해제”에서 “음소거 적용”으로 함께 바뀝니다.',
      '이름 규칙은 두 상태 모두에서 같은 답을 낼 것으로 예상합니다. 이름이 바뀌지 않기 때문입니다. 이것은 교육용 예상이며, 이 페이지가 axe를 실행해 얻은 결과가 아닙니다.',
      '그래서 상태가 실제로 바뀌는지는 이름 규칙이 아니라 aria-pressed와 상태 문구를 직접 읽어 확인합니다. 바꿔 볼 조건: 화면 폭을 320px로 줄이거나 글자 크기 설정을 키운 뒤 같은 값을 다시 확인해 보세요.',
    ],
    after:
      '이 표에 보이는 값은 이 페이지가 버튼의 DOM에서 읽은 것입니다. 화면 낭독기가 이 변화를 어떻게 전하는지는 실제 보조기술로 확인해야 합니다.',
  },
  en: {
    intro:
      'axe sees only the document at the moment it is called. What changes after pressing the button is not checked until you call it again. So UI whose state changes is checked for each state.',
    codeLabel: 'Checking each of the two states',
    before:
      'The button below is a real button on this page, and it is the same button the test opens. Predict first. When you press it, which of the name, aria-pressed, and the state text change, and which stay the same?',
    instructions:
      'Click “Mute S17 notifications” or press it with Enter or Space, and compare how the values below change.',
    solution: [
      'The name is “Mute S17 notifications” in both states. aria-pressed changes from false to true, and the visible state text changes with it from “not muted” to “muted”.',
      'The name rule is expected to give the same answer in both states, because the name does not change. This is a teaching prediction, not a result this page obtained by running axe.',
      'So whether the state really changes is confirmed by reading aria-pressed and the state text directly, not by the name rule. A condition to change: narrow the screen to 320px or raise the text size setting, then confirm the same values again.',
    ],
    after:
      'The values in this panel are what this page read from the button’s DOM. How a screen reader conveys this change has to be confirmed with real assistive technology.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <CodeBlock label={c.codeLabel} code={stateCode} />
      <p>{c.before}</p>
      <MuteToggleDemo instructions={c.instructions}>
        {c.solution.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </MuteToggleDemo>
      <p>{c.after}</p>
    </section>
  );
};
