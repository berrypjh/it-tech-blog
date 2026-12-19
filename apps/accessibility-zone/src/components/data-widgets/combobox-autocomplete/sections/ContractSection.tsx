import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<label for="city">행사 도시</label>
<input id="city" type="text" role="combobox" autocomplete="off"
       aria-autocomplete="list" aria-expanded="true" aria-controls="city-list"
       aria-activedescendant="city-1" />

<div id="city-list" role="listbox" aria-label="도시 후보">
  <div id="city-1" role="option" aria-selected="true">서울</div>
  <div id="city-2" role="option" aria-selected="false">서귀포</div>
</div>
<p role="status">“서” 후보 3곳</p>`,
  en: `<label for="city">Event city</label>
<input id="city" type="text" role="combobox" autocomplete="off"
       aria-autocomplete="list" aria-expanded="true" aria-controls="city-list"
       aria-activedescendant="city-1" />

<div id="city-list" role="listbox" aria-label="City suggestions">
  <div id="city-1" role="option" aria-selected="true">Seoul</div>
  <div id="city-2" role="option" aria-selected="false">Seogwipo</div>
</div>
<p role="status">3 suggestions for “Se”</p>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        combobox는 네이티브 텍스트 입력에 후보 목록을 붙인 것입니다. 글자를 계속 칠 수 있어야 하므로
        DOM 포커스는 입력 칸을 떠나지 않고, 화살표가 가리키는 후보는{' '}
        <code>aria-activedescendant</code>로 알립니다(
        <PageLink locale={locale} id="composite-focus" />
        ). 이름은 보이는 <code>label</code>이 줍니다.
      </>
    ),
    codeLabel: '후보 하나를 가리키고 있는 combobox',
    caption: 'combobox의 속성과 이 예제의 값',
    head: ['속성', '알리는 것', '이 예제'],
    rows: [
      [
        'role="combobox"',
        '입력 칸이 후보 목록을 가진 컨트롤이라는 것',
        '네이티브 input type="text"에 둔다',
      ],
      ['aria-expanded', '후보 목록이 지금 보이는지', '고를 후보가 하나 이상 보일 때만 true'],
      [
        'aria-controls',
        '후보 목록 요소의 ID',
        '목록 요소는 닫혀 있어도 hidden으로 문서에 남아, 참조가 끊기지 않는다',
      ],
      [
        'aria-activedescendant',
        '화살표가 가리키는 후보의 ID',
        '가리키는 후보가 있을 때만 둔다. 지금 보이는 목록 안의 ID만 가리킨다',
      ],
      [
        'aria-autocomplete="list"',
        '입력에 맞는 후보를 목록으로 내놓는다는 것',
        '입력 칸의 글자를 대신 채우지 않으므로 inline이나 both가 아니다',
      ],
      [
        'option의 aria-selected',
        'Enter를 누르면 적용될 후보',
        'APG 예제의 관례를 따라 가리키는 후보에만 true. 확정한 값이라는 뜻이 아니다',
      ],
    ],
    pitfall:
      '후보가 없는데 aria-activedescendant가 지난 ID를 계속 가리키거나, 닫힌 목록에 aria-expanded="true"가 남으면 보조기술은 없는 후보를 전합니다. 목록이 바뀌거나 닫힐 때마다 가리키는 후보를 비웁니다. 가리키는 후보는 보이는 범위로 스크롤해, 눈으로 보는 사용자도 어디를 가리키는지 알 수 있게 합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        A combobox is a native text input with a list of suggestions attached. Since typing must
        keep working, DOM focus does not leave the input, and the suggestion the arrow keys point at
        is told with <code>aria-activedescendant</code> (
        <PageLink locale={locale} id="composite-focus" />
        ). The name comes from a visible <code>label</code>.
      </>
    ),
    codeLabel: 'A combobox pointing at one suggestion',
    caption: 'Attributes of a combobox and this example’s values',
    head: ['Attribute', 'What it tells', 'This example'],
    rows: [
      [
        'role="combobox"',
        'That the input is a control with a list of suggestions',
        'Placed on a native input type="text"',
      ],
      [
        'aria-expanded',
        'Whether the suggestion list is visible now',
        'true only when at least one suggestion to choose is visible',
      ],
      [
        'aria-controls',
        'The ID of the suggestion list element',
        'The list element stays in the document with hidden while closed, so the reference never breaks',
      ],
      [
        'aria-activedescendant',
        'The ID of the suggestion the arrow keys point at',
        'Present only when a suggestion is pointed at; refers only to an ID in the list visible now',
      ],
      [
        'aria-autocomplete="list"',
        'That suggestions matching the input are offered as a list',
        'The text in the input is not filled in for the user, so it is not inline or both',
      ],
      [
        'aria-selected on an option',
        'The suggestion Enter would apply',
        'Following the convention of APG examples, true only on the suggestion pointed at; it does not mean the committed value',
      ],
    ],
    pitfall:
      'If aria-activedescendant keeps referring to an old ID when there are no suggestions, or aria-expanded="true" remains on a closed list, assistive technology conveys a suggestion that does not exist. Clear the active suggestion whenever the list changes or closes. Scroll the active suggestion into view so sighted users also know where it points.',
  },
};

export const ContractSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.contract.id}>
      <DocH2 {...toc.contract} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
