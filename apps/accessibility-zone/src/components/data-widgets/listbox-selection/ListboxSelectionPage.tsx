import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12 } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { ChangesSection } from './sections/ChangesSection';
import { ContractSection } from './sections/ContractSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { SeparateSection } from './sections/SeparateSection';
import { getToc } from './toc';

const points = {
  ko: [
    'listbox에는 DOM 포커스, 활성 항목, 선택이라는 서로 다른 값이 있습니다. aria-activedescendant 방식에서는 option이 포커스를 받지 않으므로 “활성 항목이 되었다”고 적습니다.',
    '다중 선택은 listbox에 aria-multiselectable="true"를, 선택할 수 있는 모든 option에 aria-selected의 true나 false를 둡니다. 이 예제는 화살표 · Home · End로 이동만 하고 Space와 누르기로 항목 하나를 켜고 끕니다.',
    'listbox의 화살표는 끝에서 멈춥니다. 끝에서 처음으로 돌아가는 12장의 탭 · 메뉴와 다른 규칙입니다.',
    '걸러서 가려진 선택은 남기고 목록 밖에 항상 보여 주며, 자료에서 지워진 항목의 선택은 풉니다. 결과 없음 같은 안내는 option으로 만들지 않습니다.',
  ],
  en: [
    'A listbox has different values: DOM focus, the active option, and selection. With aria-activedescendant an option does not receive focus, so write that it “became the active option”.',
    'Multiple selection puts aria-multiselectable="true" on the listbox and aria-selected true or false on every selectable option. This example only moves with the arrow keys, Home, and End, and toggles one option with Space or a press.',
    'Arrow keys in a listbox stop at the ends, a different rule from the tabs and menus of chapter 12 that wrap to the start.',
    'Selections hidden by a filter are kept and always shown outside the list, and the selection of an option removed from the data is released. Notices such as no results are not made into options.',
  ],
};

const references: DocReference[] = [
  {
    href: aria12('listbox'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — listbox role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-multiselectable'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-multiselectable'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-selected'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-selected'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('listbox'),
    source: same('W3C WAI'),
    title: same('APG — Listbox Pattern'),
    note: {
      ko: '권장 패턴. 다중 선택의 권장 키 모델, 들어올 때의 초점, Home · End와 글자 키 권고. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern: the recommended key model for multiple selection, focus on entry, and advice on Home, End, and type-ahead; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const ListboxSelectionPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <SeparateSection locale={locale} />
      <ContractSection locale={locale} />
      <PracticeSection locale={locale} />
      <ChangesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="combobox-autocomplete" />
    </DocLayout>
  );
};
