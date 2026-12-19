import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 2 / 8',
    title: 'Listbox의 단일 · 다중 선택과 포커스 분리하기',
    lead: (
      <>
        목록에서 화살표를 누를 때마다 선택이 바뀐다면, 여러 항목을 고르는 사용자는 지나가기만 해도
        고른 것을 잃습니다. 이 페이지는 <strong className="text-text-default">어디에 있는가</strong>
        와 <strong className="text-text-default">무엇을 골랐는가</strong>를 따로 다루는 다중 선택
        listbox를 만듭니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '초점이 있는 항목과 선택한 항목을 서로 다른 값으로 다루기',
      '수정키 없이 이동하고 Space로 항목마다 켜고 끄는 다중 선택 만들기',
      '항목이 지워지거나 걸러질 때 선택을 유지하고 해제하는 기준 정하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 2 of 8',
    title: 'Separating single and multiple selection from focus in a listbox',
    lead: (
      <>
        If selection changes on every arrow press in a list, a user choosing several items loses
        what they chose just by passing through. This page builds a multi-select listbox that
        handles <strong className="text-text-default">where you are</strong> and{' '}
        <strong className="text-text-default">what you chose</strong> separately.
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Handling the focused option and the selected options as different values',
      'Building multiple selection that moves without modifiers and toggles each option with Space',
      'Deciding when selection is kept or released as options are removed or filtered',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
