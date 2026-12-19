import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { CasesSection } from './sections/CasesSection';
import { InlineSection } from './sections/InlineSection';
import { PageHeader } from './sections/PageHeader';
import { QuestionsSection } from './sections/QuestionsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '떠 있는 UI는 가림 · 닫기 · 돌아갈 자리라는 책임을 만듭니다. 꼭 필요한 내용은 본문에 두고, 가끔 필요한 내용은 본문 안에서 펼치는 것을 먼저 검토합니다.',
    '의미(대화상자 · 설명 · 그 밖의 콘텐츠), 표시 방식(popover · show() · showModal()), 모달 여부는 서로 다른 질문입니다.',
    'popover 속성은 역할을 주지 않고 배경을 막지 않습니다. role="dialog"와 aria-modal은 의미만 알리고 띄우거나 막지 않습니다.',
    '배경을 막는 것은 답을 받아야 다음으로 갈 수 있을 때뿐입니다. 본문을 보며 하는 작업은 모달로 만들지 않습니다.',
  ],
  en: [
    'Floating UI creates responsibilities for covering, closing, and returning. Keep essential content in the page, and first consider opening occasional content inside the page.',
    'Semantics (dialog, description, other content), presentation (popover, show(), showModal()), and modality are separate questions.',
    'The popover attribute gives no role and blocks no background. role="dialog" and aria-modal only convey semantics; they neither show nor block.',
    'Block the background only when an answer is needed before going on. Work done while looking at the page is not made modal.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('interactive-elements', 'the-dialog-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The dialog element'),
    note: {
      ko: '규범 근거. show()와 showModal() (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for show() and showModal() (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: whatwg('popover', 'the-popover-attribute'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The popover attribute'),
    note: {
      ko: '규범 근거. 속성 값과 닫히는 조건, 의미 없는 요소에 대한 권고 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for the values and closing conditions, and the advice for elements without semantics (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: aria12('dialog'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — dialog role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('tooltip'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — tooltip role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('dialog-modal'),
    source: same('W3C WAI'),
    title: same('APG — Dialog (Modal) Pattern'),
    note: {
      ko: '권장 패턴. 모달로 표시하는 조건. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern with the conditions for marking a dialog modal; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const ChoosingOverlaysPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <InlineSection locale={locale} />
      <QuestionsSection locale={locale} />
      <CasesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="dialog-responsibilities" />
    </DocLayout>
  );
};
