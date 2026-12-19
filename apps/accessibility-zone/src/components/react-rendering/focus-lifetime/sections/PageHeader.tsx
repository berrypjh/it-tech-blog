import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 3 / 8',
    title: 'key · ref · Effect · 재렌더링 · 해제에 따른 포커스 수명 관리하기',
    lead: (
      <>
        S17 메모를 적는 도중에 목록이 다시 정렬됩니다. 적던 글과 커서는 남아 있을까요? 초점은 요소에
        붙어 있고, 요소는 React가 유지하거나 새로 만듭니다. 이 페이지는{' '}
        <strong className="text-text-default">
          요소가 유지될 때와 사라질 때를 구별하고, 사라졌을 때 초점이 갈 곳을 정하는 방법
        </strong>
        을 다룹니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '같은 key로 다시 그릴 때 유지되는 것과 key를 바꾸면 사라지는 것 구별하기',
      'ref가 실제 노드를 가리키는 시점과 Effect가 실행되는 시점 알기',
      '편집 중인 행을 지운 뒤 다음 → 이전 → 추가 버튼으로 초점 옮기기',
      '타이머 · 구독 · 늦은 콜백을 정리해 다른 곳으로 간 사용자를 끌어오지 않기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 3 of 8',
    title: 'Managing the lifetime of focus across key, ref, Effect, re-rendering, and unmounting',
    lead: (
      <>
        The list is re-sorted while you are typing the S17 note. Are your text and caret still
        there? Focus belongs to an element, and React either keeps that element or creates a new
        one. This page covers{' '}
        <strong className="text-text-default">
          how to tell when an element is kept from when it disappears, and how to decide where focus
          goes when it does
        </strong>
        .
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Telling what is kept when re-rendering with the same key from what a new key discards',
      'Knowing when a ref points to the real node and when an Effect runs',
      'Moving focus next → previous → add button after removing the row being edited',
      'Cleaning up timers, subscriptions, and late callbacks so they never pull back a user who moved on',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
