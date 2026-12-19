/**
 * 시각이 없는 날짜 값("2028-02-29")의 계산. 값은 언제나 문자열이고,
 * 계산할 때만 UTC 자정의 Date로 바꾼다. 지역 시간대를 거치지 않으므로 하루가 밀리지 않는다.
 */
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);
const toIso = (date: Date) => date.toISOString().slice(0, 10);

/** 실습에서 고를 수 있는 범위와 교육용 "오늘". 실제 오늘이 아니라 고정한 값이다. */
export const MIN = '2028-02-01';
export const MAX = '2028-03-15';
export const TODAY = '2028-02-10';

export type DateError = '' | 'format' | 'invalid' | 'range';

/** 달력에 실제로 있는 날짜면 그 값을, 아니면 null을 돌려준다. 2027-02-29는 null이다. */
export const parseDate = (text: string) => {
  const value = text.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = utc(value);
  return !Number.isNaN(date.getTime()) && toIso(date) === value ? value : null;
};

/** 빈 값은 오류가 아니다(선택 입력). 형식 → 실제 날짜 → 범위 순서로 본다. */
export const validate = (text: string): { value: string | null; error: DateError } => {
  const trimmed = text.trim();
  if (!trimmed) return { value: null, error: '' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return { value: null, error: 'format' };
  const value = parseDate(trimmed);
  if (!value) return { value: null, error: 'invalid' };
  return value < MIN || value > MAX ? { value: null, error: 'range' } : { value, error: '' };
};

export const clamp = (iso: string) => (iso < MIN ? MIN : iso > MAX ? MAX : iso);

export const addDays = (iso: string, days: number) => {
  const date = utc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
};

/** 같은 날짜 번호의 다른 달. 그 달에 없는 날이면 말일로 맞춘다(1월 31일 → 2월 29일). */
export const addMonths = (iso: string, months: number) => {
  const date = utc(iso);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, last));
  return toIso(date);
};

/** 요일 번호. 0이 일요일이다. */
export const weekday = (iso: string) => utc(iso).getUTCDay();

/** 그 주의 첫날. weekStart는 주가 시작하는 요일 번호다. */
export const startOfWeek = (iso: string, weekStart: number) =>
  addDays(iso, -((weekday(iso) - weekStart + 7) % 7));

/** 그 달을 주 단위로 나눈다. 그 달에 속하지 않는 칸은 null이다. */
export const monthWeeks = (iso: string, weekStart: number) => {
  const first = `${iso.slice(0, 7)}-01`;
  const days = Array.from({ length: 42 }, (_, i) => addDays(startOfWeek(first, weekStart), i));
  const cells = days.map((day) => (day.slice(0, 7) === first.slice(0, 7) ? day : null));
  return Array.from({ length: 6 }, (_, week) => cells.slice(week * 7, week * 7 + 7)).filter(
    (week) => week.some(Boolean),
  );
};

/** 표시용 글자. 값과 따로 만들고, 표시 언어만 따른다. */
export const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' }).format(utc(iso));

export const formatMonth = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    utc(iso),
  );

/** 주 시작 요일부터 일곱 요일의 짧은 이름과 긴 이름. 2028-01-02는 일요일이다. */
export const weekdayNames = (locale: string, weekStart: number) =>
  Array.from({ length: 7 }, (_, i) => {
    const date = utc(addDays('2028-01-02', weekStart + i));
    const name = (weekdayStyle: 'short' | 'long') =>
      new Intl.DateTimeFormat(locale, { weekday: weekdayStyle, timeZone: 'UTC' }).format(date);
    return { short: name('short'), long: name('long') };
  });
