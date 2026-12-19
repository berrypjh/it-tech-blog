import type { Locale } from '@it-tech-blog/preferences';

/** 14.4~14.8이 함께 쓰는 행사 회차(가상의 자료). ID는 두 언어와 모든 페이지에서 같다. */
export type Session = { id: string; region: string; venue: string; date: string; seats: number };

const places: Record<Locale, [string, string][]> = {
  ko: [
    ['서울', '한강홀'],
    ['서울', '남산홀'],
    ['부산', '해운대홀'],
    ['부산', '광안홀'],
    ['제주', '한라홀'],
    ['제주', '오름홀'],
  ],
  en: [
    ['Seoul', 'Hangang Hall'],
    ['Seoul', 'Namsan Hall'],
    ['Busan', 'Haeundae Hall'],
    ['Busan', 'Gwangan Hall'],
    ['Jeju', 'Halla Hall'],
    ['Jeju', 'Oreum Hall'],
  ],
};

/** S01~S24의 좌석 수. S17은 12석이다. */
const seats = [
  30, 24, 18, 40, 20, 16, 28, 36, 22, 14, 32, 26, 18, 44, 20, 34, 12, 38, 24, 16, 30, 22, 28, 10,
];

const SESSIONS_PER_VENUE = 4;

/** 회차 24개. 행사장마다 네 회차이고 날짜는 2028-03-01부터 하루씩이다. 날짜는 시각 없는 값이다. */
export const sessions = (locale: Locale): Session[] =>
  seats.map((count, i) => {
    const [region, venue] = places[locale][Math.floor(i / SESSIONS_PER_VENUE)];
    const number = String(i + 1).padStart(2, '0');
    return { id: `S${number}`, region, venue, date: `2028-03-${number}`, seats: count };
  });

/** 14장 예제의 표 · 격자 칸. 테두리로 칸을 나누고 색에만 기대지 않는다. */
export const tableClass = 'w-full border-collapse text-xsm';
export const cellClass = 'border border-stroke-light p-sm text-left align-top';
export const headClass = `${cellClass} font-semiBold text-text-default whitespace-nowrap`;
