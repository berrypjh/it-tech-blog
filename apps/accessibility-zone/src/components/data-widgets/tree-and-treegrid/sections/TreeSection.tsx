import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<ul role="tree" aria-label="지역별 회차">
  <li role="treeitem" aria-expanded="true" tabindex="0">서울
    <ul role="group">
      <li role="treeitem" aria-expanded="false" tabindex="-1">한강홀</li>
    </ul>
  </li>
  <li role="treeitem" aria-expanded="false" tabindex="-1">부산</li>
</ul>

<!-- 펼친 행사장 안의 끝 가지: aria-expanded가 없다 -->
<li role="treeitem" aria-selected="false" tabindex="-1">S01 · 2028-03-01</li>`,
  en: `<ul role="tree" aria-label="Sessions by region">
  <li role="treeitem" aria-expanded="true" tabindex="0">Seoul
    <ul role="group">
      <li role="treeitem" aria-expanded="false" tabindex="-1">Hangang Hall</li>
    </ul>
  </li>
  <li role="treeitem" aria-expanded="false" tabindex="-1">Busan</li>
</ul>

<!-- An end node inside an expanded venue: no aria-expanded -->
<li role="treeitem" aria-selected="false" tabindex="-1">S01 · 2028-03-01</li>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        tree에는 가지마다 세 가지 상태가 있습니다. 키보드가 있는 곳(활성), 사용자가 고른 것(선택),
        자식이 보이는지(확장)입니다. <PageLink locale={locale} id="listbox-selection" />의 listbox에
        확장이 하나 더해진 것이고, 셋은 서로 따라 바뀌지 않습니다.
      </>
    ),
    codeLabel: 'tree의 뼈대',
    caption: 'APG Tree View의 키와 이 예제 (교육 예시)',
    head: ['키', 'APG Tree View 패턴', '이 예제'],
    rows: [
      [
        '오른쪽 화살표',
        '접힌 가지는 펼치고 초점은 그대로. 펼친 가지에서는 첫 자식으로. 끝 가지에서는 아무 일도 없음',
        '같음',
      ],
      ['왼쪽 화살표', '펼친 가지는 접는다. 끝 가지나 접힌 가지에서는 부모로', '같음'],
      ['위 · 아래 화살표', '펼치거나 접지 않고 보이는 가지 순서로 이동', '같음. 끝에서 멈춘다'],
      ['Home · End', '첫 가지 · 보이는 마지막 가지', '같음'],
      [
        'Enter',
        '가지의 기본 동작을 실행',
        '회차는 선택, 지역과 행사장은 펼침 · 접힘. 회차에서는 Space도 선택',
      ],
      [
        '글자 키',
        '그 글자로 시작하는 가지로 이동 (권장)',
        '구현하지 않음. 지원한다고 안내하지 않는다',
      ],
    ],
    leaf: '확장 상태는 자식을 가질 수 있는 가지에만 둡니다. 끝 가지에 aria-expanded="false"를 붙이면 펼칠 것이 있다고 전해집니다. 이 예제에서 선택할 수 있는 것은 회차뿐이라, aria-selected도 회차에만 있습니다.',
    pitfall:
      '가지를 접으면 그 아래 자손은 문서에서 사라집니다. 그때 Tab이 멈출 자리나 선택이 사라진 자손을 가리키고 있으면 키보드가 갈 곳을 잃습니다. 활성 가지가 가려지면 보이는 가장 가까운 조상으로 옮기고, 가려진 선택은 나무 밖의 글로 계속 보여 줍니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        A tree has three states per node: where the keyboard is (active), what the user chose
        (selected), and whether children are shown (expanded). It is the listbox of{' '}
        <PageLink locale={locale} id="listbox-selection" /> with expansion added, and the three do
        not change along with one another.
      </>
    ),
    codeLabel: 'Skeleton of a tree',
    caption: 'Keys of the APG Tree View and this example (teaching example)',
    head: ['Key', 'APG Tree View pattern', 'This example'],
    rows: [
      [
        'Right Arrow',
        'Opens a closed node without moving focus; on an open node moves to the first child; on an end node does nothing',
        'Same',
      ],
      [
        'Left Arrow',
        'Closes an open node; on an end node or closed node moves to the parent',
        'Same',
      ],
      [
        'Up and Down Arrow',
        'Move in the order of visible nodes without opening or closing',
        'Same; stops at the ends',
      ],
      ['Home and End', 'First node and last visible node', 'Same'],
      [
        'Enter',
        'Performs the node’s default action',
        'Selects a session; expands or collapses a region or venue. Space also selects a session',
      ],
      [
        'Letter keys',
        'Move to a node starting with that letter (recommended)',
        'Not implemented, and not advertised as supported',
      ],
    ],
    leaf: 'Put the expanded state only on nodes that can have children. aria-expanded="false" on an end node conveys there is something to expand. In this example only sessions can be selected, so aria-selected is only on sessions.',
    pitfall:
      'Collapsing a node removes its descendants from the document. If the Tab stop or the selection then refers to a vanished descendant, the keyboard has nowhere to go. When the active node is hidden move it to the nearest visible ancestor, and keep showing a hidden selection in text outside the tree.',
  },
};

export const TreeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tree.id}>
      <DocH2 {...toc.tree} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.leaf}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
