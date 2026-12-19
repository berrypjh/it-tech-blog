import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';
import { understanding, wcag22 } from '@/components/shared/wcag';

import { PageHeader } from './sections/PageHeader';
import { PopoverPracticeSection } from './sections/PopoverPracticeSection';
import { PopoverSection } from './sections/PopoverSection';
import { TooltipPracticeSection } from './sections/TooltipPracticeSection';
import { TooltipSection } from './sections/TooltipSection';
import { getToc } from './toc';

const points = {
  ko: [
    'Tooltip은 트리거를 설명하는 짧은 글입니다. 초점을 받지 않고 링크나 버튼을 담지 않으며, 트리거가 aria-describedby로 가리킵니다.',
    '호버와 포커스로 열리는 내용은 포인터를 그 위로 옮겨도 유지되고, 초점을 옮기지 않고 닫을 수 있으며, 타이머로 사라지지 않아야 합니다(1.4.13, AA). 닫은 뒤 다시 여는 규칙은 기준 밖의 제품 결정입니다.',
    '링크나 버튼이 필요한 도움말은 여는 버튼과 popover로 만듭니다. 바깥을 눌러 닫혔을 때는 초점을 여는 버튼으로 되돌리지 않습니다.',
    '호버만으로 꼭 필요한 정보를 전하지 않습니다. 터치와 미지원 환경에서도 읽고 조작할 수 있는 본문 대안을 둡니다.',
  ],
  en: [
    'A tooltip is short text describing its trigger. It receives no focus, holds no links or buttons, and is referenced by the trigger with aria-describedby.',
    'Content opened by hover and focus must stay when the pointer moves over it, be dismissible without moving focus, and not vanish on a timer (1.4.13, AA). The rule for reopening after dismissal is a product decision outside the criterion.',
    'Help that needs links or buttons is built with an opening button and a popover. When an outside press closes it, focus is not pulled back to the opening button.',
    'Do not convey essential information by hover alone. Provide an alternative in the page that can be read and operated on touch and where unsupported.',
  ],
};

const references: DocReference[] = [
  {
    href: wcag22('content-on-hover-or-focus'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 1.4.13 Content on Hover or Focus (Level AA)'),
    note: { ko: '규범 근거 (2024-12-12)', en: 'The normative basis (2024-12-12)' },
  },
  {
    href: understanding('content-on-hover-or-focus'),
    source: same('W3C WAI'),
    title: same('Understanding SC 1.4.13: Content on Hover or Focus'),
    note: {
      ko: '적용 조건과 예외의 해설 (보충 자료)',
      en: 'Explains when it applies and the exceptions (supporting)',
    },
  },
  {
    href: whatwg('popover', 'the-popover-attribute'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The popover attribute'),
    note: {
      ko: '규범 근거. auto의 닫히는 조건 · popovertarget · 초점 복귀 조건 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for how auto closes, popovertarget, and when focus returns (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: aria12('tooltip'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — tooltip role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('tooltip'),
    source: same('W3C WAI'),
    title: same('APG — Tooltip Pattern'),
    note: {
      ko: '작업 중인 패턴. 문서가 스스로 태스크포스 합의가 없다고 밝힘. 규범이 아님 (2026-12-19 확인)',
      en: 'A pattern in progress; the document itself says it lacks task force consensus. Not normative (checked 2026-12-19)',
    },
  },
];

export const TooltipAndPopoverPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TooltipSection locale={locale} />
      <TooltipPracticeSection locale={locale} />
      <PopoverSection locale={locale} />
      <PopoverPracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="focus-return-paths" />
    </DocLayout>
  );
};
