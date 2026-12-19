import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { MethodsSection } from './sections/MethodsSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { ResponsibilitiesSection } from './sections/ResponsibilitiesSection';
import { getToc } from './toc';

const points = {
  ko: [
    'dialog가 모달인지는 여는 메서드가 정합니다. showModal()은 문서의 나머지를 조작할 수 없게 하고, show()는 그대로 둡니다. open 속성이나 z-index로는 모달이 되지 않습니다.',
    '모달인지는 겉모습이 아니라 배경의 버튼이 실제로 눌리는지, Tab이 밖으로 나가는지로 확인합니다.',
    'role="dialog"와 aria-modal="true"는 의미만 알립니다. 이름 · 배경 차단 · 처음 초점 · Escape · 복귀는 작성자가 모두 구현해야 합니다.',
    '네이티브 dialog를 쓰면 작성자에게 남는 일은 이름, 처음 초점의 자리, 연 요소가 사라졌을 때의 복귀 자리입니다.',
  ],
  en: [
    'Whether a dialog is modal is decided by the opening method. showModal() makes the rest of the document inoperable, and show() leaves it alone. The open attribute or z-index does not make it modal.',
    'Check modality not by looks but by whether a background button can really be pressed and whether Tab gets out.',
    'role="dialog" and aria-modal="true" only convey semantics. The name, background blocking, initial focus, Escape, and return all have to be implemented by the author.',
    'With the native dialog, what remains for the author is the name, the place of initial focus, and where to return when the opener is gone.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('interactive-elements', 'the-dialog-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The dialog element'),
    note: {
      ko: '규범 근거. show() · showModal() · 초점 단계 · cancel과 close (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for show(), showModal(), the focusing steps, and cancel and close (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: aria12('dialog'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — dialog role'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: aria12('aria-modal'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-modal'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('dialog-modal'),
    source: same('W3C WAI'),
    title: same('APG — Dialog (Modal) Pattern'),
    note: {
      ko: '권장 패턴. 사용자 정의 대화상자의 키보드 동작. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern with the keyboard behavior of a custom dialog; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const DialogResponsibilitiesPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <MethodsSection locale={locale} />
      <PracticeSection locale={locale} />
      <ResponsibilitiesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="modal-dialog" />
    </DocLayout>
  );
};
