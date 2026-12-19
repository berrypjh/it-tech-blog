import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = `<!-- 토글: 이름은 그대로, 상태가 바뀐다 -->
<button type="button" aria-pressed="true">S17 알림 음소거</button>

<!-- 명령 버튼: 이름이 다음에 할 일을 말한다. aria-pressed를 쓰지 않는다 -->
<button type="button">S17 알림 음소거 해제</button>

<!-- 섞은 경우 (잘못된 예): 이름도 바뀌고 상태도 바뀐다 -->
<button type="button" aria-pressed="true">S17 알림 음소거 해제</button>`;

const content = {
  ko: {
    intro:
      '켜고 끄는 버튼을 만드는 방법은 두 가지입니다. 상태를 가진 토글로 만들거나, 누르면 일어날 일을 이름으로 말하는 명령 버튼으로 만듭니다. 둘 다 쓸 수 있지만 섞으면 안 됩니다.',
    caption: '토글과 명령 버튼',
    head: ['', '토글', '명령 버튼'],
    rows: [
      ['이름', '두 상태에서 같음', '상태에 따라 바뀜. 다음에 할 일을 말함'],
      ['상태', 'aria-pressed가 전함', '속성 없음. 이름과 주변 문구가 전함'],
      [
        '계약에 적을 것',
        '안정적인 이름, 눌림 값과 보이는 표시의 일치',
        '두 이름, 이름이 바뀌는 시점',
      ],
    ],
    codeLabel: '세 가지 마크업',
    after:
      'ARIA 작성 안내(APG)의 버튼 패턴은 토글의 라벨이 상태에 따라 바뀌지 않는 것이 중요하다고 적고, 라벨을 바꾸는 설계라면 aria-pressed가 필요하지 않다고 설명합니다. 섞은 경우에는 “음소거 해제, 눌림”처럼 뜻이 반대로 읽힐 수 있습니다. APG는 권장 패턴이고 규범은 아닙니다.',
    calloutTitle: '눌림 상태와 완료 안내를 겹치지 않기',
    callout:
      '사용자가 토글을 누른 자리에서 눌림 상태가 바뀌면 그 변화가 이미 상태를 전합니다. 여기에 “음소거했습니다”라는 안내를 또 내면 같은 내용을 두 번 듣게 됩니다. 별도의 안내는 눌림 상태가 전하지 못하는 것에만 씁니다. 예를 들어 저장이 실패했다는 사실입니다.',
  },
  en: {
    intro:
      'There are two ways to build an on/off button: a toggle that holds state, or a command button whose name says what pressing will do. Either works, but they must not be mixed.',
    caption: 'Toggle and command button',
    head: ['', 'Toggle', 'Command button'],
    rows: [
      ['Name', 'The same in both states', 'Changes with the state; says what happens next'],
      ['State', 'Conveyed by aria-pressed', 'No attribute; the name and nearby text convey it'],
      [
        'What to write in the contract',
        'A stable name; pressed value matching the visible indication',
        'Both names, and when the name changes',
      ],
    ],
    codeLabel: 'Three pieces of markup',
    after:
      'The Button Pattern in the ARIA Authoring Practices Guide (APG) says it is critical that a toggle’s label does not change with its state, and explains that a design that changes the label does not need aria-pressed. In the mixed case it can read with the opposite meaning, like “unmute, pressed”. APG is a recommended pattern, not normative.',
    calloutTitle: 'Do not overlap the pressed state and a completion notice',
    callout:
      'When the pressed state changes where the user pressed the toggle, that change already conveys the state. Adding a notice such as “Muted” makes the same thing heard twice. Use a separate notice only for what the pressed state cannot convey, for example that saving failed.',
  },
};

export const ToggleSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.toggle.id}>
      <DocH2 {...toc.toggle} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
