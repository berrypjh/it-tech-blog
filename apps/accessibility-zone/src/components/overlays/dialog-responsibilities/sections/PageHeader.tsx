import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '13장 · 2 / 5',
    title: '네이티브 dialog와 사용자 정의 Dialog의 책임 비교하기',
    lead: (
      <>
        화면 가운데에 상자를 띄우고 뒤를 어둡게 칠하면 모달처럼 보입니다. 하지만 Tab이 뒤의 버튼에
        닿고 뒤의 버튼이 눌린다면 모달이 아닙니다. 이 페이지는{' '}
        <strong className="text-text-default">브라우저가 맡아 주는 일</strong>을 실제{' '}
        <code>dialog</code>로 확인하고, 직접 만들 때 그 일을 누가 떠맡는지 정리합니다.
      </>
    ),
    readingTime: '읽는 시간 약 11분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'show()와 showModal()이 같은 요소를 어떻게 다르게 여는지 구분하기',
      'open · :modal · 초점 · 배경 버튼을 실제 DOM에서 대조하기',
      'role="dialog"와 aria-modal만으로 생기지 않는 동작 짚기',
    ],
  },
  en: {
    eyebrow: 'Chapter 13 · 2 of 5',
    title: 'Comparing the responsibilities of the native dialog and a custom dialog',
    lead: (
      <>
        A box floated in the middle with the back painted dark looks modal. But if Tab reaches a
        button behind it and that button can be pressed, it is not modal. This page checks{' '}
        <strong className="text-text-default">what the browser takes care of</strong> with a real{' '}
        <code>dialog</code>, and lists who takes that work on when a dialog is built by hand.
      </>
    ),
    readingTime: 'About 11 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Telling apart how show() and showModal() open the same element',
      'Comparing open, :modal, focus, and a background button in the real DOM',
      'Pointing out behavior that role="dialog" and aria-modal alone do not create',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
