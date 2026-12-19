import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 3 / 8',
    title: 'Combobox · Autocomplete의 입력 · 후보 · 선택 · 닫기 구현하기',
    lead: (
      <>
        도시 이름을 치는 동안 후보 목록이 뜨는 입력 칸에는 값이 넷 있습니다.{' '}
        <strong className="text-text-default">입력한 글자</strong>,{' '}
        <strong className="text-text-default">가리키는 후보</strong>,{' '}
        <strong className="text-text-default">확정한 값</strong>, 그리고 DOM 포커스입니다. 이
        페이지는 넷이 서로 다른 순간에도 사용자가 고른 값만 확정되는 combobox를 만듭니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '입력 칸에 초점을 둔 채 후보를 aria-activedescendant로 가리키기',
      '화살표 · Enter · Escape · Tab과 누르기의 정책을 글과 화면에서 하나로 맞추기',
      '늦게 온 응답과 취소 뒤의 응답, 한글 조합 중의 키 다루기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 3 of 8',
    title:
      'Implementing input, suggestions, selection, and closing for a combobox with autocomplete',
    lead: (
      <>
        An input that shows suggestions while you type a city name holds four values: the{' '}
        <strong className="text-text-default">typed text</strong>, the{' '}
        <strong className="text-text-default">active suggestion</strong>, the{' '}
        <strong className="text-text-default">committed value</strong>, and DOM focus. This page
        builds a combobox that commits only the value the user chose, even at moments when the four
        differ.
      </>
    ),
    readingTime: 'About 16 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Referring to a suggestion with aria-activedescendant while focus stays in the input',
      'Making the policy for arrows, Enter, Escape, Tab, and pressing the same in text and on screen',
      'Handling late responses, responses after cancel, and keys during Hangul composition',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
