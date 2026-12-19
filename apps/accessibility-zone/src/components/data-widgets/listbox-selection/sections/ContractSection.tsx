import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<div role="listbox" aria-label="행사장 (여러 곳 선택)" aria-multiselectable="true">
  <div role="option" id="venue-1" aria-selected="true"  tabindex="0">A홀</div>
  <div role="option" id="venue-2" aria-selected="false" tabindex="-1">B홀</div>
  <div role="option" id="venue-3" aria-selected="false" tabindex="-1">C홀</div>
</div>`,
  en: `<div role="listbox" aria-label="Venues (choose several)" aria-multiselectable="true">
  <div role="option" id="venue-1" aria-selected="true"  tabindex="0">Hall A</div>
  <div role="option" id="venue-2" aria-selected="false" tabindex="-1">Hall B</div>
  <div role="option" id="venue-3" aria-selected="false" tabindex="-1">Hall C</div>
</div>`,
};

const keys = `const onKeyDown = (event) => {
  // 조합 중이거나 수정키가 있으면 맡지 않는다 · leave composition and modifiers alone
  if (event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  const { key } = event;

  if (moves[key]) { // ArrowDown · ArrowUp · Home · End
    event.preventDefault();
    focusOption(idAfterMove(options, focusedId, moves[key])); // 선택은 그대로 · selection untouched
  } else if (key === ' ') {
    event.preventDefault();
    toggle(focusedId); // 이 항목 하나만 · only this option
  }
};`;

const content = {
  ko: {
    intro:
      '여럿을 고를 수 있다는 사실은 listbox에 aria-multiselectable="true"로 알립니다. 선택할 수 있는 option은 고르지 않았을 때도 aria-selected="false"를 가집니다. 속성을 빼면 “고르지 않음”이 아니라 “고를 수 없음”으로 전해질 수 있습니다. 항목의 ID와 React key는 순서 번호가 아니라 자료의 고정된 식별자로 만들어, 목록이 걸러지거나 줄어도 같은 항목이 같은 ID를 갖게 합니다.',
    codeLabel: '다중 선택 listbox의 속성',
    policy:
      'APG는 다중 선택에 두 가지 키 모델을 적습니다. 권장 모델은 수정키를 누르지 않아도 되는 방식이고, 이 예제는 그 가운데 꼭 필요한 키만 골랐습니다. 아래 표의 오른쪽 칸은 규범이 아니라 이 예제의 정책입니다.',
    caption: 'APG의 권장 키와 이 예제의 정책 (교육 예시)',
    head: ['키', 'APG 권장 모델', '이 예제'],
    rows: [
      [
        '아래 · 위 화살표',
        '다음 · 이전 항목으로 초점 이동',
        '같음. 선택은 바꾸지 않고, 끝에서 멈춘다',
      ],
      ['Home · End', '선택 사항. 항목이 다섯 개를 넘으면 강하게 권장', '처음 · 끝 항목으로 이동'],
      ['Space', '초점이 있는 항목의 선택 상태를 바꾼다', '같음'],
      [
        '글자 키',
        '그 글자로 시작하는 항목으로 이동 (권장)',
        '한 글자로 찾기. 조합 중인 입력은 맡지 않는다',
      ],
      [
        'Shift+화살표 · Ctrl+A 등',
        '선택 사항인 범위 · 전체 선택',
        '구현하지 않음. 항목이 일곱 개라 Space로 충분하다고 판단',
      ],
    ],
    keysLabel: '이동과 선택을 나눈 키 처리',
    wrap: (locale: Locale) => (
      <>
        12장의 탭 · 메뉴 · 도구 모음은 끝에서 처음으로 돌아갔습니다(
        <PageLink locale={locale} id="tabs-pattern" />
        ). listbox는 끝에서 멈춥니다. 긴 목록에서 끝에 닿았다는 사실 자체가 정보이기 때문이고,
        그래서 두 이동 규칙은 코드에서도 따로 둡니다.
      </>
    ),
    pitfall:
      '한글처럼 조합해서 입력하는 글자는 listbox의 글자 키 찾기에 닿지 않을 수 있습니다. 입력 칸이 아닌 곳에서는 조합이 시작되지 않거나 브라우저마다 다르게 전달됩니다. 이름으로 찾는 일이 중요하면 실습처럼 거르기 입력 칸을 따로 둡니다.',
  },
  en: {
    intro:
      'That several can be chosen is told with aria-multiselectable="true" on the listbox. A selectable option carries aria-selected="false" even when not chosen; leaving the attribute off can convey “cannot be chosen” rather than “not chosen”. Build each option’s ID and React key from a fixed identifier in the data, not from its position, so the same option keeps the same ID when the list is filtered or shrinks.',
    codeLabel: 'Attributes of a multi-select listbox',
    policy:
      'APG describes two key models for multiple selection. The recommended one needs no modifier keys, and this example picks only the keys it needs from it. The right column below is this example’s policy, not a norm.',
    caption: 'APG’s recommended keys and this example’s policy (teaching example)',
    head: ['Key', 'APG recommended model', 'This example'],
    rows: [
      [
        'Down and Up Arrow',
        'Move focus to the next or previous option',
        'Same. Selection does not change, and it stops at the ends',
      ],
      [
        'Home and End',
        'Optional; strongly recommended for more than five options',
        'Move to the first or last option',
      ],
      ['Space', 'Changes the selection state of the focused option', 'Same'],
      [
        'Letter keys',
        'Move to an option starting with that letter (recommended)',
        'Find by one character; input under composition is left alone',
      ],
      [
        'Shift+Arrow, Ctrl+A, and so on',
        'Optional range and select-all keys',
        'Not implemented; with seven options Space was judged enough',
      ],
    ],
    keysLabel: 'Key handling that separates moving from selecting',
    wrap: (locale: Locale) => (
      <>
        The tabs, menus, and toolbars of chapter 12 wrapped from the end to the start (
        <PageLink locale={locale} id="tabs-pattern" />
        ). A listbox stops at the ends, because in a long list reaching the end is itself
        information; so the two movement rules are also kept apart in code.
      </>
    ),
    pitfall:
      'Characters entered by composition, such as Hangul, may not reach a listbox’s letter-key search. Outside a text field, composition may not start or is delivered differently by browser. If finding by name matters, provide a separate filter field as the exercise does.',
  },
};

export const ContractSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.contract.id}>
      <DocH2 {...toc.contract} />
      <p>{c.intro}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.policy}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.keysLabel} code={keys} tone="good" />
      <p>{c.wrap(locale)}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
