import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { cellClass, headClass, sessions, tableClass } from '../../shared/sessions';
import { getToc } from '../toc';

const code = {
  ko: `<table>
  <caption>3월 회차 (교육 예시)</caption>
  <thead>
    <tr>
      <th scope="col">회차</th>
      <th scope="col">행사장</th>
      <th scope="col" aria-sort="ascending">
        <button type="button">날짜</button>
      </th>
      <th scope="col">좌석</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">S15</th>
      <td>광안홀</td> <td>2028-03-15</td> <td>20</td>
    </tr>
  </tbody>
</table>`,
  en: `<table>
  <caption>March sessions (teaching example)</caption>
  <thead>
    <tr>
      <th scope="col">Session</th>
      <th scope="col">Venue</th>
      <th scope="col" aria-sort="ascending">
        <button type="button">Date</button>
      </th>
      <th scope="col">Seats</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">S15</th>
      <td>Gwangan Hall</td> <td>2028-03-15</td> <td>20</td>
    </tr>
  </tbody>
</table>`,
};

const content = {
  ko: {
    intro:
      '회차를 읽고 견주는 일에는 제목과 헤더 관계를 갖춘 네이티브 table이면 됩니다. 아래 표는 실제 table 요소이고, 페이지가 더한 키 처리가 없습니다. 스크린 리더 사용자는 자기 도구의 표 명령으로 칸을 오가며 행과 열의 헤더를 함께 듣습니다.',
    caption: '3월 회차 일부 (교육 예시)',
    head: ['회차', '행사장', '날짜', '좌석'],
    sort: '열을 정렬하는 버튼이 필요해도 구조는 그대로입니다. 헤더 칸 안에 네이티브 버튼을 넣고, 지금 정렬된 열의 헤더에만 aria-sort를 둡니다. 버튼은 Tab으로 닿고 Enter와 Space로 눌립니다. 정렬 버튼 하나 때문에 grid로 바꾸면, 버튼 하나를 얻으려고 표 전체의 키를 떠맡게 됩니다.',
    codeLabel: '정렬 버튼이 있는 네이티브 table',
    note: '이 코드의 정렬은 다음 페이지의 grid에서 실제로 동작시켜 봅니다. 여기서는 구조만 봅니다.',
  },
  en: {
    intro:
      'For reading and comparing sessions, a native table with a caption and header relationships is enough. The table below is a real table element with no key handling added by the page. Screen reader users move among cells with their own tool’s table commands and hear the row and column headers along with each cell.',
    caption: 'Some March sessions (teaching example)',
    head: ['Session', 'Venue', 'Date', 'Seats'],
    sort: 'Even when a button to sort a column is needed, the structure stays. Put a native button inside the header cell, and put aria-sort only on the header of the column sorted now. The button is reached with Tab and pressed with Enter and Space. Switching to a grid because of one sort button means taking on the keys of the whole table to gain one button.',
    codeLabel: 'A native table with a sort button',
    note: 'The sorting in this code is made to work for real in the grid on the next page. Here, look only at the structure.',
  },
};

export const TableSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.table.id}>
      <DocH2 {...toc.table} />
      <p>{c.intro}</p>
      <div className="my-xl overflow-x-auto">
        <table className={tableClass}>
          <caption className="p-sm text-left font-semiBold text-text-default">{c.caption}</caption>
          <thead>
            <tr>
              {c.head.map((label) => (
                <th key={label} scope="col" className={headClass}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions(locale)
              .slice(14, 19)
              .map((session) => (
                <tr key={session.id}>
                  <th scope="row" className={headClass}>
                    {session.id}
                  </th>
                  <td className={cellClass}>{session.venue}</td>
                  <td className={cellClass}>{session.date}</td>
                  <td className={cellClass}>{session.seats}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <p>{c.sort}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
