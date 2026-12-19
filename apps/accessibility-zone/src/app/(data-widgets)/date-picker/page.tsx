import { getServerLocale } from '@it-tech-blog/preferences/server';

import { DatePickerPage } from '@/components/data-widgets/date-picker/DatePickerPage';

const metadata = {
  ko: {
    title: 'Date Picker의 직접 입력 · 달력 이동 · 날짜 설명 연결하기 — A11y Lab',
    description:
      '직접 입력만으로 날짜를 고를 수 있게 라벨 · 형식 · 오류를 잇고, 달력 대화상자에서 날짜마다 Tab이 멈추지 않게 하며, 월말 · 윤년 · 제한 날짜와 시간대 없는 날짜 값을 다루는 페이지.',
  },
  en: {
    title:
      'Connecting direct entry, calendar movement, and date descriptions in a date picker — A11y Lab',
    description:
      'Tying the label, format, and error so a date can be chosen by typing alone, keeping Tab from stopping on every date in a calendar dialog, and handling month ends, leap years, limited dates, and date-only values without a time zone.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <DatePickerPage locale={await getServerLocale()} />;

export default Page;
