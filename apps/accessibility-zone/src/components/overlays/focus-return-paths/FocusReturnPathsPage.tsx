import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';
import { wcag22 } from '@/components/shared/wcag';

import { PageHeader } from './sections/PageHeader';
import { RulesSection } from './sections/RulesSection';
import { StaleSection } from './sections/StaleSection';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '겹친 모달에서 Escape 한 번은 맨 위 창 하나만 닫고, 초점은 그 창을 연 요소로 갑니다. 브라우저가 하는 일이므로 페이지가 Escape를 여러 곳에서 처리하지 않습니다.',
    '연 요소가 사라졌으면 작성자가 도착지를 정합니다. 이 예제는 다음 행 → 이전 행 → 목록이 비어도 남는 버튼 순입니다. focus()를 부른 뒤 activeElement로 도착을 확인합니다.',
    '창을 열 때마다 세대를 올리고 요청에 실어 보냅니다. 이전 세대의 완료는 데이터만 반영하고 창을 닫거나 초점을 옮기지 않습니다. 저장 중의 중복 누름은 새 요청을 만들지 않습니다.',
    '복귀는 직전 위치 · 열린 층과 닫은 이유 · 예상 도착지 · 실제 활성 요소 · 배경 조작으로 기록하고, 실제 보조기술로 보지 않은 것은 미확인으로 남깁니다.',
  ],
  en: [
    'With stacked modals, one Escape closes only the top window and focus goes to the element that opened it. The browser does this, so the page does not handle Escape in several places.',
    'When the opener is gone, the author sets the destination. Here it is the next row, then the previous row, then a button that remains when the list is empty. After calling focus(), check arrival with activeElement.',
    'Raise a generation on every open and send it with the request. A completion from an earlier generation applies data only; it neither closes the window nor moves focus. Pressing save again while saving makes no new request.',
    'Record a return by the position just before, the open layers and reason for closing, the expected destination, the actual active element, and background operation, and leave what was not checked with real assistive technology as unconfirmed.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('interactive-elements', 'the-dialog-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The dialog element'),
    note: {
      ko: '규범 근거. 닫기 요청과 닫은 뒤 초점이 돌아가는 요소 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for close requests and the element focus returns to after closing (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: wcag22('focus-order'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.4.3 Focus Order (Level A)'),
    note: { ko: '규범 근거 (2024-12-12)', en: 'The normative basis (2024-12-12)' },
  },
  {
    href: apg('dialog-modal'),
    source: same('W3C WAI'),
    title: same('APG — Dialog (Modal) Pattern'),
    note: {
      ko: '권장 패턴. 연 요소가 없어졌을 때 작업 흐름에 맞는 요소로 초점을 둔다는 권고. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern advising focus on an element that fits the work flow when the opener no longer exists; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const FocusReturnPathsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RulesSection locale={locale} />
      <StaleSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="choosing-list-inputs" />
    </DocLayout>
  );
};
