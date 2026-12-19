import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { RemovalSection } from './sections/RemovalSection';
import { StateSection } from './sections/StateSection';
import { TimingSection } from './sections/TimingSection';
import { getToc } from './toc';

const points = {
  ko: [
    '같은 부모 아래 같은 종류 · 같은 key의 컴포넌트는 다시 그려도 state와 노드가 유지됩니다. key가 바뀌거나 지워지면 state와 노드가 사라지고 초점도 잃습니다.',
    '버튼을 눌러 재정렬하면 초점은 그 버튼에 있습니다. key의 실패로 단정하지 말고, 입력에 초점을 둔 채 일어나는 갱신에서 값 · 선택 범위 · 초점을 따로 관찰합니다.',
    'ref는 commit 때 실제 노드로 채워집니다. 초점은 Effect나 이벤트 핸들러에서, 노드가 문서에 있는지와 지금 초점이 어디인지를 확인한 뒤 옮깁니다.',
    '편집 중인 행을 지우기 전에 다음 → 이전 → 추가 버튼 순서로 갈 곳을 정하고, 지운 뒤 한 번만 옮깁니다. 이 순서는 이 예제의 정책입니다.',
    '타이머 · 구독 · 늦은 콜백은 정리 함수에서 끊습니다. StrictMode의 추가 실행은 개발 중에만 일어나며, 매 렌더 focus() · 임의의 대기 · 난수 key로 덮지 않습니다.',
  ],
  en: [
    'A component of the same kind and key under the same parent keeps its state and node when re-rendered. When the key changes or it is removed, state and node are gone and focus is lost.',
    'When you reorder by pressing a button, focus is on that button. Do not conclude the key failed; observe value, selection range, and focus separately in an update that happens while focus is in a field.',
    'A ref is filled with the real node at commit. Move focus in an Effect or an event handler, after checking the node is in the document and where focus is now.',
    'Before removing the row being edited, decide where to go in the order next → previous → add button, and move once after. This order is this example’s policy.',
    'Cut off timers, subscriptions, and late callbacks in the cleanup function. StrictMode’s extra runs happen only in development; do not cover them with focus() on every render, arbitrary waits, or random keys.',
  ],
};

const references: DocReference[] = [
  SOURCES.state,
  SOURCES.refs,
  SOURCES.useEffect,
  SOURCES.strictMode,
];

export const FocusLifetimePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <StateSection locale={locale} />
      <TimingSection locale={locale} />
      <RemovalSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="portal-overlays" />
    </DocLayout>
  );
};
