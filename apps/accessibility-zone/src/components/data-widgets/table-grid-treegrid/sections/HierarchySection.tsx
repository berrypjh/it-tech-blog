import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<!-- tree: 이름 하나씩 -->
<ul role="tree" aria-label="지역별 회차">
  <li role="treeitem" aria-expanded="true">서울
    <ul role="group">
      <li role="treeitem">S01</li>
    </ul>
  </li>
</ul>

<!-- treegrid: 행마다 여러 열 -->
<table role="treegrid" aria-label="지역별 회차와 좌석">
  <tr aria-level="1" aria-expanded="true"><td>서울</td><td></td><td>212</td></tr>
  <tr aria-level="2"><td>S01</td><td>2028-03-01</td><td>30</td></tr>
</table>`,
  en: `<!-- tree: one name each -->
<ul role="tree" aria-label="Sessions by region">
  <li role="treeitem" aria-expanded="true">Seoul
    <ul role="group">
      <li role="treeitem">S01</li>
    </ul>
  </li>
</ul>

<!-- treegrid: several columns per row -->
<table role="treegrid" aria-label="Sessions and seats by region">
  <tr aria-level="1" aria-expanded="true"><td>Seoul</td><td></td><td>212</td></tr>
  <tr aria-level="2"><td>S01</td><td>2028-03-01</td><td>30</td></tr>
</table>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        지역 아래 행사장, 그 아래 회차처럼 계층이 있으면 먼저 펼침으로 충분한지 봅니다(
        <PageLink locale={locale} id="disclosure-and-accordion" />
        ). 수십 개의 가지를 화살표로 빠르게 오르내려야 할 때 tree를 쓰고, 가지마다 날짜와 좌석 같은
        열을 함께 읽어야 할 때만 treegrid를 씁니다.
      </>
    ),
    caption: '계층이 있는 자료의 구조',
    head: ['구조', '항목이 가진 것', '맞는 작업'],
    rows: [
      [
        '펼침(disclosure)을 겹친 목록',
        '링크와 버튼. 네이티브 요소 그대로',
        '가지가 적고, 가끔 펼쳐 본다',
      ],
      ['tree', '이름 하나와 펼침 · 선택 상태', '많은 가지를 화살표로 오가며 하나를 고른다'],
      ['treegrid', '여러 열의 셀과 펼침 상태', '가지를 펼치면서 열의 값을 읽고 견준다'],
    ],
    codeLabel: '같은 자료의 tree와 treegrid',
    pitfall:
      'tree의 항목을 CSS로 열처럼 나란히 놓아도 treegrid가 되지 않습니다. 보조기술에는 여전히 긴 이름 하나로 전해지고, 날짜가 어느 열의 값인지 알 수 없습니다. 열이 뜻을 가지면 행과 셀과 열 헤더가 있는 구조여야 합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        With a hierarchy, such as venues under a region and sessions under those, first see whether
        disclosures are enough (<PageLink locale={locale} id="disclosure-and-accordion" />
        ). Use a tree when dozens of branches must be traveled quickly with arrow keys, and a
        treegrid only when columns such as date and seats must be read along with each branch.
      </>
    ),
    caption: 'Structures for hierarchical data',
    head: ['Structure', 'What an item holds', 'Fitting task'],
    rows: [
      [
        'A list with nested disclosures',
        'Links and buttons, as native elements',
        'Few branches, expanded now and then',
      ],
      [
        'tree',
        'One name plus expanded and selected state',
        'Travel many branches with arrow keys and choose one',
      ],
      [
        'treegrid',
        'Cells in several columns plus expanded state',
        'Read and compare column values while expanding branches',
      ],
    ],
    codeLabel: 'A tree and a treegrid for the same data',
    pitfall:
      'Laying out tree items side by side like columns with CSS does not make a treegrid. Assistive technology still receives one long name, and cannot tell which column a date belongs to. If columns carry meaning, the structure must have rows, cells, and column headers.',
  },
};

export const HierarchySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.hierarchy.id}>
      <DocH2 {...toc.hierarchy} />
      <p>{c.intro(locale)}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
