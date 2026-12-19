import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { apg, aria12, whatwg } from '@/components/shared/aria';
import { NextPage } from '@/components/shared/PageLink';

import { CalendarSection } from './sections/CalendarSection';
import { InputSection } from './sections/InputSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { ValuesSection } from './sections/ValuesSection';
import { getToc } from './toc';

const points = {
  ko: [
    '날짜 고르기는 직접 입력만으로 끝낼 수 있어야 합니다. 라벨, 늘 보이는 형식 안내, 이유를 말하는 오류를 입력 칸에 잇고, 먼저 네이티브 날짜 입력으로 충분한지 봅니다.',
    '달력은 모달 대화상자 안의 격자입니다. 이름 · 처음 초점 · Escape · 연 버튼으로의 복귀는 대화상자의 계약을, Tab 정지 하나와 화살표 이동은 격자의 계약을 씁니다.',
    '키보드 탐색 날짜(tabindex="0"), 선택한 날짜(aria-selected), 오늘(aria-current="date")은 서로 다른 표시입니다. 칸마다 완전한 날짜를 이름으로 줍니다.',
    '날짜 검사는 칸을 떠날 때와 Enter에서 하고 초점을 옮기지 않습니다. 달력에 없는 날짜와 범위 밖의 날짜는 이유를 나누어 알립니다.',
    '날짜 값은 시각 없는 문자열로 두고 UTC로만 계산합니다. 표시 언어와 주 시작 요일은 값과 따로 둡니다.',
  ],
  en: [
    'Choosing a date must be finishable by typing alone. Tie a label, an always-visible format hint, and an error that gives the reason to the input, and first see whether the native date input is enough.',
    'A calendar is a grid inside a modal dialog. The name, initial focus, Escape, and return to the opener follow the dialog’s contract; one Tab stop and arrow movement follow the grid’s.',
    'The keyboard navigation date (tabindex="0"), the selected date (aria-selected), and today (aria-current="date") are different markings. Give each cell the full date as its name.',
    'Validate dates when leaving the field and on Enter, without moving focus. Tell dates not on the calendar and dates out of range with separate reasons.',
    'Keep the date value as a string without a time and compute only in UTC. Keep the display language and week start apart from the value.',
  ],
};

const references: DocReference[] = [
  {
    href: whatwg('input', 'date-state-(type=date)'),
    source: same('WHATWG'),
    title: same('HTML Living Standard — Date state (type=date)'),
    note: {
      ko: '규범 근거. 값은 언제나 연도-월-일 문자열',
      en: 'The normative basis; the value is always a year-month-day string',
    },
  },
  {
    href: aria12('aria-current'),
    source: same('W3C'),
    title: same('WAI-ARIA 1.2 — aria-current'),
    note: {
      ko: '규범 근거. date 값 (2023-06-06)',
      en: 'The normative basis; the date value (2023-06-06)',
    },
  },
  {
    href: `${apg('dialog-modal')}examples/datepicker-dialog/`,
    source: same('W3C WAI'),
    title: same('APG — Date Picker Dialog Example'),
    note: {
      ko: '예제. 스스로 실제 서비스용이 아니라고 밝히며 조합에 따라 지원이 빠질 수 있다고 적음. 규범이 아님 (2025-08-12 갱신본, 2026-12-19 확인)',
      en: 'An example that states it is not intended for production and that support may be missing in some combinations; not normative (updated 2025-08-12, checked 2026-12-19)',
    },
  },
  {
    href: apg('grid'),
    source: same('W3C WAI'),
    title: same('APG — Grid Pattern'),
    note: {
      ko: '권장 패턴. 규범이 아니며 예제가 호환성을 보증하지 않음 (2026-12-19 확인)',
      en: 'A recommended pattern; not normative, and examples do not guarantee compatibility (checked 2026-12-19)',
    },
  },
  {
    href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat',
    source: same('MDN'),
    title: same('Intl.DateTimeFormat'),
    note: {
      ko: '참고 자료. 표시 언어와 시간대를 지정해 날짜 글자 만들기',
      en: 'Reference: making date text with a given display language and time zone',
    },
  },
];

export const DatePickerPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <InputSection locale={locale} />
      <CalendarSection locale={locale} />
      <PracticeSection locale={locale} />
      <ValuesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="virtualized-lists" />
    </DocLayout>
  );
};
