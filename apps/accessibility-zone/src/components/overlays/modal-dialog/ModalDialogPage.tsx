import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { ClosingSection } from './sections/ClosingSection';
import { FocusSection } from './sections/FocusSection';
import { NameSection } from './sections/NameSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    '모달의 이름은 보이는 제목을 aria-labelledby로 잇습니다. aria-describedby는 짧은 메시지에만 쓰고, 제목과 목록이 있는 긴 안내에는 쓰지 않습니다.',
    '처음 초점은 내용이 정합니다. 입력이 할 일이면 입력 칸, 긴 안내면 tabindex="-1"을 준 맨 위의 제목, 되돌릴 수 없는 확인이면 취소입니다. dialog 자체에는 tabindex를 주지 않습니다.',
    '닫기 버튼 · 취소 · Escape · 확인 어느 길이든 close 이벤트 한 곳에서 한 번만 정리합니다. 결과를 두 번 반영하지 않습니다.',
    '배경 차단과 복귀는 showModal()에 맡기고 Tab 가두기를 겹치지 않습니다. 직접 쓴 inert나 스크롤 잠금이 있다면 닫을 때 남기지 않습니다.',
  ],
  en: [
    'Name a modal by connecting its visible title with aria-labelledby. Use aria-describedby only for a short message, not for long guidance with headings and lists.',
    'The content decides initial focus: the field when typing is the job, a top title with tabindex="-1" for long guidance, and cancel for a confirmation that cannot be undone. Do not put tabindex on the dialog itself.',
    'Whichever of the close button, cancel, Escape, or confirm is used, clean up once in the one close event. Do not apply a result twice.',
    'Leave background blocking and return to showModal() and do not layer a Tab trap on top. If inert or a scroll lock was written by hand, leave none behind on close.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('interactive-elements', 'the-dialog-element'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — The dialog element'),
    note: {
      ko: '규범 근거. 초점 단계 · autofocus · tabindex 금지 · cancel과 close · 닫은 뒤 초점 (2026-12-18 갱신본, 2026-12-19 확인)',
      en: 'The normative basis for the focusing steps, autofocus, no tabindex, cancel and close, and focus after closing (updated 2026-12-18, checked 2026-12-19)',
    },
  },
  {
    href: aria12('aria-describedby'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-describedby'),
    note: { ko: '규범 근거 (2023-06-06)', en: 'The normative basis (2023-06-06)' },
  },
  {
    href: apg('dialog-modal'),
    source: same('W3C WAI'),
    title: same('APG — Dialog (Modal) Pattern'),
    note: {
      ko: '권장 패턴. 처음 초점의 자리와 설명을 잇지 않는 경우. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern with where initial focus goes and when to omit a description; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
];

export const ModalDialogPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <NameSection locale={locale} />
      <FocusSection locale={locale} />
      <ClosingSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="tooltip-and-popover" />
    </DocLayout>
  );
};
