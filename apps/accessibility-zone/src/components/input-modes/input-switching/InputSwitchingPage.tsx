import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';
import { understanding, wcag22 } from '@/components/shared/wcag';

import { INFORMATIVE, NORMATIVE } from '../shared/sources';

import { ConcurrentSection } from './sections/ConcurrentSection';
import { NamesSection } from './sections/NamesSection';
import { PageHeader } from './sections/PageHeader';
import { RecordSection } from './sections/RecordSection';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '2.5.3(A)은 글자 라벨이 있는 컴포넌트의 이름에 보이는 글자가 들어 있으라고 요구합니다. 음성 입력 사용자는 보이는 글자를 말하므로, 보이는 글자를 이름으로 쓰고 항목 글자로 줄마다 구별합니다.',
    '첫 터치로 마우스 · 키보드 · 포커스를 영영 배제하지 않습니다. 2.5.6(AAA)은 입력 방식의 제한을, 2.1.1(A)은 키보드 조작을 다루며 수준이 다릅니다.',
    '끝에 닿은 버튼은 disabled 대신 aria-disabled로 알려 초점을 잃지 않게 합니다. 순서가 바뀌며 초점이 떨어졌을 때만 같은 버튼으로 되돌리고, 포인터로 누른 사람의 초점을 억지로 옮기지 않습니다.',
    '확정했을 때만 “B, 3개 중 3번째” 같은 위치를 한 번 알립니다. 취소와 끝에서의 누름은 순서를 바꾸지 않고 새 알림도 만들지 않습니다.',
    '페이지가 확인하는 것은 DOM의 이름 · 순서 · 초점까지입니다. 음성 제어, 스위치 제어, 화면 낭독기, 실제 터치와 회전은 기기에서 따로 확인하고 그전에는 미확인으로 적습니다.',
  ],
  en: [
    '2.5.3 (A) requires that the name of a component with a text label contains the visible text. Speech input users say what they see, so use the visible text as the name and tell rows apart by the item letter.',
    'Do not exclude mouse, keyboard, and focus forever after a first touch. 2.5.6 (AAA) covers restricting input modalities and 2.1.1 (A) covers keyboard operation; their levels differ.',
    'Tell that a button reached the end with aria-disabled instead of disabled so focus is not lost. Return focus to the same button only when the reorder dropped it, and do not force focus on someone who pressed with a pointer.',
    'Announce a position such as “B, 3 of 3” once, only on confirming. Cancels and presses at the end change no order and create no new notice.',
    'What the page checks goes as far as names, order, and focus in the DOM. Check voice control, switch control, screen readers, and real touch and rotation separately on devices, and record them as not checked until then.',
  ],
};

const references: DocReference[] = [
  {
    href: wcag22('label-in-name'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.3 Label in Name'),
    note: NORMATIVE,
  },
  {
    href: wcag22('concurrent-input-mechanisms'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.5.6 Concurrent Input Mechanisms'),
    note: NORMATIVE,
  },
  {
    href: wcag22('keyboard'),
    source: same('W3C'),
    title: same('WCAG 2.2 — 2.1.1 Keyboard'),
    note: NORMATIVE,
  },
  {
    href: understanding('label-in-name'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.3 Label in Name'),
    note: INFORMATIVE,
  },
  {
    href: understanding('concurrent-input-mechanisms'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.6 Concurrent Input Mechanisms'),
    note: INFORMATIVE,
  },
  {
    href: understanding('dragging-movements'),
    source: same('W3C WAI'),
    title: same('Understanding SC 2.5.7 Dragging Movements'),
    note: INFORMATIVE,
  },
];

export const InputSwitchingPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <NamesSection locale={locale} />
      <ConcurrentSection locale={locale} />
      <TaskSection locale={locale} />
      <RecordSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="jsx-dom-contract" />
    </DocLayout>
  );
};
