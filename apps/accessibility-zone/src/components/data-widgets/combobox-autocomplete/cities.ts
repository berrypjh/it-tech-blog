import type { Locale } from '@it-tech-blog/preferences';

/** 14.3 교육용 도시 목록(가상의 서버 자료). 언어마다 따로 두고, 이름의 앞 글자로 찾는다. */
export type City = { id: string; name: string };

const names: Record<Locale, string[]> = {
  ko: ['서울', '서귀포', '서산', '부산', '부천', '대구', '대전', '광주', '인천', '울산'],
  en: [
    'Seoul',
    'Seogwipo',
    'Seosan',
    'Busan',
    'Bucheon',
    'Daegu',
    'Daejeon',
    'Gwangju',
    'Incheon',
    'Ulsan',
  ],
};

export const cities = (locale: Locale): City[] =>
  names[locale].map((name, i) => ({ id: `city-${i + 1}`, name }));

/** 실습이 시작할 때 이미 확정되어 있는 값(부산 · Busan). */
export const initialCity = (locale: Locale) => cities(locale)[3];

export const searchCities = (locale: Locale, query: string) => {
  const wanted = query.trim().toLocaleLowerCase();
  return wanted
    ? cities(locale).filter((city) => city.name.toLocaleLowerCase().startsWith(wanted))
    : [];
};
