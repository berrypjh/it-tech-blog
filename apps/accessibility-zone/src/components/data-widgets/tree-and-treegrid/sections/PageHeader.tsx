import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 6 / 8',
    title: 'Tree · Treegrid의 계층 · 확장 · 선택 · 탐색 구현하기',
    lead: (
      <>
        계층이 있는 목록에서는 오른쪽 화살표 하나가 “펼치기”이기도 하고 “안으로 들어가기”이기도
        합니다. 이 페이지는 <strong className="text-text-default">지역 → 행사장 → 회차</strong>를
        실제 tree로, 같은 자료의 일부를 작은 treegrid로 만들어 두 구조의 키와 상태를 견줍니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 2개',
    learnItems: [
      'tree에서 활성 · 선택 · 확장을 서로 다른 상태로 다루기',
      '접힌 자손, 늦게 오는 자식, 지워진 선택 처리하기',
      'treegrid의 초점 모델을 정하고 셀 이동과 펼침 구분하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 6 of 8',
    title: 'Implementing hierarchy, expansion, selection, and navigation in a tree and treegrid',
    lead: (
      <>
        In a hierarchical list, one Right Arrow is both “expand” and “go inside”. This page builds{' '}
        <strong className="text-text-default">region → venue → session</strong> as a real tree, and
        part of the same data as a small treegrid, to compare the keys and states of the two
        structures.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Handling active, selected, and expanded as different states in a tree',
      'Handling collapsed descendants, late children, and a removed selection',
      'Deciding a treegrid’s focus model and separating cell movement from expansion',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
