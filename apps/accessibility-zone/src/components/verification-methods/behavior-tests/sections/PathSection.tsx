import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const pathCode = `const reset = page.getByRole('button', { name: '처음 상태로', exact: true });
const toggle = page.getByRole('button', { name: 'S17 알림 음소거', exact: true });

await reset.focus(); // 출발점만 정한다. 이 뒤의 이동은 실제 Tab이다
await page.keyboard.press('Tab');
await expect(toggle).toBeFocused();

await page.keyboard.press('Enter');
await expect(toggle).toHaveAttribute('aria-pressed', 'true');
await expect(toggle).toBeFocused();

await page.keyboard.press('Space');
await expect(toggle).toHaveAttribute('aria-pressed', 'false');
await expect(toggle).toBeFocused();

await page.keyboard.press('Tab');
await expect(toggle).not.toBeFocused();
await page.keyboard.press('Shift+Tab');
await expect(toggle).toBeFocused();

await toggle.click();
await expect(toggle).toHaveAttribute('aria-pressed', 'true');`;

const snapshotCode = `await expect(toggle).toMatchAriaSnapshot(\`
  - button "S17 알림 음소거" [pressed=true]
\`);`;

const content = {
  ko: {
    intro:
      '검사를 쓰기 전에 기대값을 손으로 정합니다. 기대값을 구현 코드에서 계산해 오면, 구현이 틀렸을 때 기대값도 함께 틀립니다.',
    caption: '기대 경로 (C가 만족해야 하는 값)',
    head: ['단계', '조작', 'aria-pressed', '상태 문구', '전환 횟수', '초점'],
    rows: [
      ['1', '출발: “처음 상태로”에 초점', 'false', '음소거 해제', '0', '처음 상태로'],
      ['2', 'Tab', 'false', '음소거 해제', '0', 'S17 알림 음소거'],
      ['3', 'Enter', 'true', '음소거 적용', '1', 'S17 알림 음소거'],
      ['4', 'Space', 'false', '음소거 해제', '2', 'S17 알림 음소거'],
      ['5', 'Tab', 'false', '음소거 해제', '2', '다음 조작 요소 (풀이 보기)'],
      ['6', 'Shift+Tab', 'false', '음소거 해제', '2', 'S17 알림 음소거'],
      ['7', '클릭', 'true', '음소거 적용', '3', '단언하지 않음'],
    ],
    after:
      '7단계에서 초점을 단언하지 않는 것은 클릭한 버튼에 초점이 가는지가 브라우저 엔진마다 다를 수 있기 때문입니다. 모든 엔진에 같은 값을 강요하지 않고, 관찰값으로만 남깁니다. macOS의 Safari 계열에서는 버튼까지 가는 키가 Option+Tab입니다.',
    codeLabel: '같은 경로를 구동하는 검사',
    bIntro:
      '같은 기대표를 결함 B에 대면, 이름이 있어 1 · 2단계는 만족하고 3단계에서 어긋납니다. Enter 뒤에도 aria-pressed가 false이기 때문입니다. 기대표가 같으므로 C가 만족하는 단계와 B가 어긋나는 단계를 나란히 말할 수 있습니다.',
    wrongCaption: '흔한 오판',
    wrongHead: ['검사가 한 것', '증명하지 않는 것'],
    wrong: [
      [
        'toggle.press(…)가 통과',
        'Tab으로 도달할 수 있는지. 이 호출은 대상에 초점을 직접 준 뒤 키를 누릅니다',
      ],
      ['toggle.click()이 통과', '키보드로 눌리는지'],
      ['aria-pressed가 true', '보이는 표시도 함께 바뀌었는지. 상태 문구를 따로 단언합니다'],
      ['한 번 눌러 true', '한 번에 한 번만 바뀌는지. 두 번째 입력의 결과까지 봅니다'],
      ['ARIA 스냅숏이 일치', '초점 위치, 화면 낭독기의 발화, 과업 완료'],
    ],
    snapshotLabel: 'ARIA 스냅숏: 구조 회귀의 보조 증거',
    snapshotAfter:
      'ARIA 스냅숏은 역할 · 이름 · 눌림 상태를 한 덩어리로 견주어 구조가 바뀐 것을 알려 줍니다. 그것만으로 초점이나 발화, 과업 완료를 증명하지는 않습니다.',
  },
  en: {
    intro:
      'Set the expected values by hand before writing the check. If you compute expected values from the implementation, they are wrong together when the implementation is wrong.',
    caption: 'Expected path (values C must satisfy)',
    head: ['Step', 'Action', 'aria-pressed', 'State text', 'Toggle count', 'Focus'],
    rows: [
      ['1', 'Start: focus on “Reset”', 'false', 'not muted', '0', 'Reset'],
      ['2', 'Tab', 'false', 'not muted', '0', 'Mute S17 notifications'],
      ['3', 'Enter', 'true', 'muted', '1', 'Mute S17 notifications'],
      ['4', 'Space', 'false', 'not muted', '2', 'Mute S17 notifications'],
      ['5', 'Tab', 'false', 'not muted', '2', 'The next control (Show solution)'],
      ['6', 'Shift+Tab', 'false', 'not muted', '2', 'Mute S17 notifications'],
      ['7', 'Click', 'true', 'muted', '3', 'Not asserted'],
    ],
    after:
      'Focus is not asserted at step 7 because whether a clicked button receives focus can differ between browser engines. Instead of forcing one value on every engine, it is kept as an observation only. In Safari-family browsers on macOS, the key that reaches a button is Option+Tab.',
    codeLabel: 'A check that drives the same path',
    bIntro:
      'Hold the same table against defect B: it has a name, so steps 1 and 2 are satisfied, and it diverges at step 3, because aria-pressed is still false after Enter. With one table you can state side by side the steps C satisfies and the step where B diverges.',
    wrongCaption: 'Common misjudgments',
    wrongHead: ['What the check did', 'What it does not prove'],
    wrong: [
      [
        'toggle.press(…) passed',
        'That Tab can reach it. This call focuses the target directly and then presses the key',
      ],
      ['toggle.click() passed', 'That it can be pressed by keyboard'],
      [
        'aria-pressed is true',
        'That the visible indication changed too. Assert the state text separately',
      ],
      [
        'true after one press',
        'That it changes once per press. Look at the result of the second input as well',
      ],
      ['The ARIA snapshot matched', 'Where focus is, screen reader speech, task completion'],
    ],
    snapshotLabel: 'ARIA snapshot: supporting evidence for structural regression',
    snapshotAfter:
      'An ARIA snapshot compares role, name, and pressed state as one piece and tells you the structure changed. By itself it does not prove focus, speech, or task completion.',
  },
};

export const PathSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.path.id}>
      <DocH2 {...toc.path} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <CodeBlock label={c.codeLabel} code={pathCode} />
      <p>{c.bIntro}</p>
      <DocTable caption={c.wrongCaption} head={c.wrongHead} rows={c.wrong} />
      <CodeBlock label={c.snapshotLabel} code={snapshotCode} />
      <p>{c.snapshotAfter}</p>
    </section>
  );
};
