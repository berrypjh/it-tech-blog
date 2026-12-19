import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, htmlAria, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { AutocompleteSection } from './sections/AutocompleteSection';
import { OptionsSection } from './sections/OptionsSection';
import { PageHeader } from './sections/PageHeader';
import { SelectSection } from './sections/SelectSection';
import { VariationsSection } from './sections/VariationsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '값이 적고 정해져 있으며 하나를 고른다면 label과 네이티브 select로 끝냅니다. 이름 · 키 · 터치 화면의 선택 화면을 브라우저와 운영체제가 맡습니다.',
    '컨트롤은 편집할 수 있는지, 목록에 없는 값을 받는지, 값이 언제 확정되는지, 모바일에서 무엇을 치르는지로 견줍니다. 여럿을 고르면 checkbox 묶음을 먼저 검토하고, 이름으로 찾아야 할 만큼 길 때만 combobox를 씁니다.',
    'option은 이름과 선택 상태만 전합니다. 링크와 버튼은 option 안에 넣지 않고 목록 밖에 두거나, 행마다 조작을 가진 목록이나 표로 만듭니다.',
    'HTML의 autocomplete는 필드의 목적과 자동 채움을, aria-autocomplete는 제안이 나타나는 방식을 알립니다. 서로 대신하지 않습니다.',
  ],
  en: [
    'When values are few and fixed and one is chosen, finish with a label and the native select. The browser and operating system handle the name, the keys, and the picker on touch screens.',
    'Compare controls by whether text can be edited, whether a value not in the list is accepted, when the value is committed, and what it costs on mobile. For several choices consider a checkbox group first, and use a combobox only when the list is long enough to need finding by name.',
    'An option conveys only a name and a selected state. Links and buttons go outside the list, not inside an option, or the structure becomes a list or table whose rows hold the actions.',
    'HTML’s autocomplete tells the field’s purpose and autofill; aria-autocomplete tells how suggestions appear. Neither stands in for the other.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('form-elements', 'the-select-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The select element'),
    note: {
      ko: '규범 근거 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: aria12('option'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — option role'),
    note: {
      ko: '규범 근거. 자식 요소가 표현용으로 다뤄짐 (2023-06-06)',
      en: 'The normative basis; children are treated as presentational (2023-06-06)',
    },
  },
  {
    href: aria12('aria-autocomplete'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-autocomplete'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: htmlAria('el-select'),
    source: same('W3C'),
    title: same('ARIA in HTML — select, option, datalist'),
    note: {
      ko: '규범 근거. 네이티브 요소의 암묵적 역할 (2026-08-11)',
      en: 'The normative basis for implicit roles of native elements (2026-08-11)',
    },
  },
  {
    href: apg('listbox'),
    source: same('W3C WAI'),
    title: same('APG — Listbox Pattern'),
    note: {
      ko: '권장 패턴. option 안의 요소와 상호작용을 지원하지 않는다는 설명. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern, stating that interacting with elements inside an option is not supported; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const ChoosingListInputsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <SelectSection locale={locale} />
      <VariationsSection locale={locale} />
      <OptionsSection locale={locale} />
      <AutocompleteSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="listbox-selection" />
    </DocLayout>
  );
};
