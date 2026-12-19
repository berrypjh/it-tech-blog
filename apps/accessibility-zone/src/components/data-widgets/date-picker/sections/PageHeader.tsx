import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 7 / 8',
    title: 'Date Picker의 직접 입력 · 달력 이동 · 날짜 설명 연결하기',
    lead: (
      <>
        날짜를 아는 사용자에게 달력은 돌아가는 길입니다. 생일을 넣으려고 달을 수백 번 넘기게 해서는
        안 됩니다. 이 페이지는{' '}
        <strong className="text-text-default">직접 입력으로 끝낼 수 있는 날짜 칸</strong>을 먼저
        만들고, 달력은 그 위에 더하는 선택지로 둡니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 2개',
    learnItems: [
      '날짜 칸에 라벨 · 형식 · 오류를 잇고 네이티브 입력과 견주기',
      '달력 대화상자에서 Tab 정지 하나로 날짜를 옮기고 확정 · 취소하기',
      '월말 · 윤년 · 제한 날짜와 시간대 없는 날짜 값 다루기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 7 of 8',
    title: 'Connecting direct entry, calendar movement, and date descriptions in a date picker',
    lead: (
      <>
        For a user who knows the date, a calendar is a detour. Entering a birthday must not take
        hundreds of month flips. This page first builds{' '}
        <strong className="text-text-default">a date field that typing alone can finish</strong>,
        and keeps the calendar as an option added on top.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Tying the label, format, and error to a date field and comparing with the native input',
      'Moving among dates with one Tab stop in a calendar dialog, then confirming or canceling',
      'Handling month ends, leap years, limited dates, and date-only values without a time zone',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
