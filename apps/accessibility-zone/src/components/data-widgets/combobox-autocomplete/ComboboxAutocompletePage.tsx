import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { AsyncSection } from './sections/AsyncSection';
import { ContractSection } from './sections/ContractSection';
import { PageHeader } from './sections/PageHeader';
import { PolicySection } from './sections/PolicySection';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    'combobox는 네이티브 텍스트 입력에 role="combobox" · aria-expanded · aria-controls · aria-autocomplete를 두고, DOM 포커스는 입력 칸에 둔 채 가리키는 후보를 aria-activedescendant로 알립니다. 가리키는 후보가 없으면 속성을 두지 않습니다.',
    '입력한 글자, 가리키는 후보, 확정한 값은 서로 다른 값입니다. 이 예제에서 값은 후보를 가리킨 뒤의 Enter와 후보 누르기로만 바뀌고, Escape와 Tab은 확정한 값을 바꾸지 않습니다.',
    '현재 요청의 응답만 후보 목록을 바꿉니다. 목록이 바뀌면 가리키던 후보를 비우고, 닫은 목록은 늦은 응답이 다시 열지 못합니다.',
    '찾는 중 · 결과 없음 · 오류는 option이 아니라 목록 밖의 글과 짧은 알림으로 전합니다.',
    '조합 중의 화살표 · Enter · Escape는 맡지 않습니다. 조합을 끝내는 Enter가 후보를 확정하지 않는지는 실제 한글 입력기로 확인합니다.',
  ],
  en: [
    'A combobox puts role="combobox", aria-expanded, aria-controls, and aria-autocomplete on a native text input, keeps DOM focus in the input, and tells the active suggestion with aria-activedescendant. With no active suggestion, the attribute is absent.',
    'The typed text, the active suggestion, and the committed value are different values. In this example the value changes only by Enter after pointing at a suggestion or by pressing a suggestion; Escape and Tab do not change the committed value.',
    'Only the current request’s response changes the suggestion list. When the list changes the active suggestion is cleared, and a late response cannot reopen a closed list.',
    'Finding, no results, and errors are conveyed not as options but as text outside the list and a short notice.',
    'Arrow keys, Enter, and Escape during composition are not handled. Check with a real Korean input method that the Enter ending composition does not commit a suggestion.',
  ],
};

const references: DocReference[] = [
  {
    href: aria12('combobox'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — combobox role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-activedescendant'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-activedescendant'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-autocomplete'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-autocomplete'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('combobox'),
    source: same('W3C WAI'),
    title: same('APG — Combobox Pattern'),
    note: {
      ko: '권장 패턴. 네 가지 자동 완성 방식과 화살표 · Enter · Escape의 동작. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern: the four autocomplete behaviors and the behavior of arrows, Enter, and Escape; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
  {
    href: 'https://www.w3.org/TR/uievents/#events-compositionevents',
    source: same('W3C'),
    title: same('UI Events — Composition Events'),
    note: {
      ko: '조합의 시작 · 갱신 · 종료 이벤트와 키 이벤트의 isComposing. 작업 초안이라 바뀔 수 있음',
      en: 'Composition start, update, and end events and isComposing on key events; a working draft, so it may change',
    },
  },
  {
    href: whatwg('form-control-infrastructure', 'autofill'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — Autofill'),
    note: {
      ko: 'autocomplete 속성의 규범 근거 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for the autocomplete attribute (updated 2026-12-18, checked 2026-12-19)',
    },
  },
];

export const ComboboxAutocompletePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ContractSection locale={locale} />
      <PolicySection locale={locale} />
      <PracticeSection locale={locale} />
      <AsyncSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="table-grid-treegrid" />
    </DocLayout>
  );
};
