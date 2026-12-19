import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = `// "2028-03-01" 자정을 지역 시각으로 만들고 UTC로 바꾼다 · local midnight converted to UTC
const date = new Date(2028, 2, 1);
date.toISOString().slice(0, 10); // 서울에서는 "2028-02-29" · in Seoul this is "2028-02-29"`;

const good = `// 값은 문자열로 두고, 계산할 때만 UTC 자정으로 바꾼다 · keep the string; compute at UTC midnight
const addDays = (iso, days) => {
  const date = new Date(\`\${iso}T00:00:00Z\`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
addDays('2028-02-28', 1); // "2028-02-29"
addDays('2028-02-29', 1); // "2028-03-01"

// 표시는 값과 따로 만든다 · the display is made separately from the value
new Intl.DateTimeFormat('ko', { dateStyle: 'full', timeZone: 'UTC' }).format(date);`;

const content = {
  ko: {
    intro:
      '“행사 날짜”는 시각이 없는 값입니다. 2028년 2월 29일은 서울에서도 뉴욕에서도 2월 29일이어야 합니다. 그런데 날짜를 시각으로 바꿔 다루면 시간대에 따라 하루가 밀립니다. 값, 표시 언어, 주 시작 요일은 서로 다른 설정이므로 따로 둡니다.',
    caption: '날짜 칸의 네 가지 설정',
    head: ['설정', '정하는 것', '이 예제'],
    rows: [
      ['값', '저장하고 보내는 날짜', '연도-월-일 문자열. 시각과 시간대가 없다'],
      ['표시 언어', '달 이름, 요일 이름, 날짜를 읽는 순서', '페이지의 언어 설정을 따른다'],
      ['주 시작 요일', '달력의 첫 열과 Home · End의 도착지', '실습의 설정. 언어와 묶지 않는다'],
      ['입력 형식', '사용자가 치는 글자의 모양', '값과 같은 연도-월-일. 안내 글에 적는다'],
    ],
    badLabel: '날짜를 지역 시각으로 다뤄 하루가 밀리는 코드',
    goodLabel: '날짜를 문자열로 두고 UTC로만 계산하는 코드',
    pitfall:
      '윤년과 월말은 직접 계산하지 않고 날짜 계산에 맡깁니다. 그 뒤 결과를 다시 문자열로 바꿔 처음 넣은 값과 같은지 견주면, 2027-02-29처럼 달력에 없는 날짜를 가려낼 수 있습니다. 조용히 3월 1일로 바꿔 받아들이지 않습니다.',
  },
  en: {
    intro:
      'An “event date” is a value without a time. February 29, 2028 must be February 29 in Seoul and in New York. But handling a date as a time shifts it by a day depending on the time zone. The value, display language, and week start are different settings, so keep them apart.',
    caption: 'Four settings of a date field',
    head: ['Setting', 'What it decides', 'This example'],
    rows: [
      ['Value', 'The date stored and sent', 'A year-month-day string with no time or time zone'],
      [
        'Display language',
        'Month names, weekday names, and the order a date is read',
        'Follows the page’s language setting',
      ],
      [
        'Week start',
        'The first calendar column and where Home and End land',
        'A setting in the exercise; not tied to the language',
      ],
      [
        'Input format',
        'The shape of what the user types',
        'Year-month-day, same as the value; stated in the hint',
      ],
    ],
    badLabel: 'Code that handles a date as local time and shifts a day',
    goodLabel: 'Code that keeps the date as a string and computes only in UTC',
    pitfall:
      'Leave leap years and month ends to date arithmetic rather than computing them by hand. Then turning the result back into a string and comparing it with what was entered catches dates not on the calendar, such as 2027-02-29. Do not silently accept it as March 1.',
  },
};

export const ValuesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.values.id}>
      <DocH2 {...toc.values} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.badLabel} code={bad} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good} tone="good" />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
