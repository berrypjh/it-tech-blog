import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<dialog aria-labelledby="cal-title">
  <h3 id="cal-title">행사 날짜 고르기</h3>
  <button type="button">이전 달</button>
  <p id="cal-month" aria-live="polite">2028년 2월</p>
  <button type="button">다음 달</button>

  <table role="grid" aria-labelledby="cal-month">
    <thead><tr><th scope="col" abbr="일요일">일</th> …</tr></thead>
    <tbody><tr>
      <td role="gridcell" tabindex="-1" aria-current="date"
          aria-label="2028년 2월 10일 목요일, 오늘">10</td>
      <td role="gridcell" tabindex="0" aria-selected="true"
          aria-label="2028년 2월 29일 화요일">29</td>
    </tr></tbody>
  </table>
  <form method="dialog"><button>취소</button></form>
</dialog>`,
  en: `<dialog aria-labelledby="cal-title">
  <h3 id="cal-title">Choose the event date</h3>
  <button type="button">Previous month</button>
  <p id="cal-month" aria-live="polite">February 2028</p>
  <button type="button">Next month</button>

  <table role="grid" aria-labelledby="cal-month">
    <thead><tr><th scope="col" abbr="Sunday">Sun</th> …</tr></thead>
    <tbody><tr>
      <td role="gridcell" tabindex="-1" aria-current="date"
          aria-label="Thursday, February 10, 2028, today">10</td>
      <td role="gridcell" tabindex="0" aria-selected="true"
          aria-label="Tuesday, February 29, 2028">29</td>
    </tr></tbody>
  </table>
  <form method="dialog"><button>Cancel</button></form>
</dialog>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        달력은 새 부품이 아니라 앞에서 만든 둘을 겹친 것입니다. 바깥은{' '}
        <PageLink locale={locale} id="modal-dialog" />의 모달 대화상자이고, 안쪽은{' '}
        <PageLink locale={locale} id="grid-interaction" />의 격자입니다. 그래서 이름, 처음 초점,
        Escape, 닫은 뒤 연 버튼으로의 복귀는 대화상자의 계약을, Tab 정지 하나와 화살표 이동은 격자의
        계약을 그대로 씁니다.
      </>
    ),
    codeLabel: '대화상자 안의 날짜 격자',
    states:
      '날짜 칸에는 서로 다른 표시가 셋 있습니다. 한 달에 날짜가 서른 개쯤 있어도 Tab은 그 가운데 하나에만 멈춥니다.',
    caption: '달력의 세 날짜와 속성',
    head: ['날짜', '뜻', '속성', '눈에 보이는 표시'],
    rows: [
      ['키보드 탐색 날짜', '화살표가 지금 있는 날짜', 'tabindex="0"과 실제 초점', '초점 링'],
      ['선택한 날짜', '입력 칸에 들어 있는 값', 'aria-selected="true"', '테두리와 굵은 글자'],
      ['오늘', '기준이 되는 날짜', 'aria-current="date"', '밑줄. 이름에도 “오늘”을 넣는다'],
    ],
    names:
      '칸에 보이는 것은 “29” 하나지만, 그것만 들어서는 몇 월 무슨 요일인지 알 수 없습니다. 칸마다 완전한 날짜를 이름으로 주고, 요일 헤더에는 abbr로 긴 이름을 답니다. 달과 연도는 격자의 이름으로 잇고, 달이 바뀌면 그 글이 조용히 알려지게 합니다.',
    keysCaption: 'APG 날짜 선택 예제의 키와 이 예제 (교육 예시)',
    keysHead: ['키', 'APG Date Picker Dialog 예제', '이 예제'],
    keys: [
      ['좌 · 우 화살표', '전날 · 다음 날', '같음. 달의 경계를 넘으면 달이 바뀐다'],
      ['위 · 아래 화살표', '지난주 · 다음 주의 같은 요일', '같음'],
      ['Home · End', '그 주의 첫날 · 마지막 날', '같음. 주 시작 요일 설정을 따른다'],
      ['Page Up · Page Down', '이전 달 · 다음 달의 같은 날짜', '같음. 없는 날이면 말일로'],
      ['Shift+Page Up · Down', '이전 해 · 다음 해', '구현하지 않음. 고를 수 있는 범위가 두 달이다'],
      ['Enter · Space', '날짜를 고르고 닫고, 연 버튼으로 초점', '같음'],
      ['Escape', '고르지 않고 닫고, 연 버튼으로 초점', '같음. 네이티브 dialog의 동작'],
    ],
    note: 'APG의 이 예제는 스스로 “실제 서비스용 코드가 아니다”라고 밝히고, 브라우저와 보조기술 조합에 따라 지원이 빠질 수 있다고 적습니다. 여기의 키는 그 예제를 따른 선택이고 규범이 아닙니다. 키보드만으로 달을 넘길 수 없는 사용자를 위해 “이전 달” · “다음 달” 버튼을 함께 둡니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        A calendar is not a new part but two already built, layered. The outside is the modal dialog
        of <PageLink locale={locale} id="modal-dialog" />, and the inside is the grid of{' '}
        <PageLink locale={locale} id="grid-interaction" />. So the name, initial focus, Escape, and
        return to the opener after closing follow the dialog’s contract, and one Tab stop with arrow
        movement follows the grid’s.
      </>
    ),
    codeLabel: 'A date grid inside a dialog',
    states:
      'A date cell has three different markings. Though a month has about thirty dates, Tab stops on only one of them.',
    caption: 'Three dates in the calendar and their attributes',
    head: ['Date', 'Meaning', 'Attribute', 'Visible marking'],
    rows: [
      [
        'Keyboard navigation date',
        'The date the arrow keys are on now',
        'tabindex="0" and real focus',
        'Focus ring',
      ],
      ['Selected date', 'The value in the input', 'aria-selected="true"', 'Border and bold text'],
      [
        'Today',
        'The reference date',
        'aria-current="date"',
        'Underline; “today” is also in the name',
      ],
    ],
    names:
      'What shows in a cell is just “29”, but hearing only that does not tell the month or weekday. Give each cell the full date as its name, and put the long name on weekday headers with abbr. Tie the month and year as the grid’s name, and let that text be announced politely when the month changes.',
    keysCaption: 'Keys of the APG date picker example and this example (teaching example)',
    keysHead: ['Key', 'APG Date Picker Dialog example', 'This example'],
    keys: [
      [
        'Left and Right Arrow',
        'Previous and next day',
        'Same; crossing a month boundary changes the month',
      ],
      ['Up and Down Arrow', 'Same weekday of the previous and next week', 'Same'],
      ['Home and End', 'First and last day of the week', 'Same; follows the week-start setting'],
      [
        'Page Up and Page Down',
        'Same day number in the previous and next month',
        'Same; the last day if that day does not exist',
      ],
      [
        'Shift+Page Up and Down',
        'Previous and next year',
        'Not implemented; the selectable range is two months',
      ],
      ['Enter and Space', 'Select the date, close, and focus the opener', 'Same'],
      [
        'Escape',
        'Close without selecting and focus the opener',
        'Same; the native dialog’s behavior',
      ],
    ],
    note: 'This APG example itself states that its code is “not intended for production environments” and that support may be missing in some browser and assistive technology combinations. The keys here are a choice following that example, not a norm. For users who cannot flip months with the keyboard alone, “Previous month” and “Next month” buttons are provided as well.',
  },
};

export const CalendarSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.calendar.id}>
      <DocH2 {...toc.calendar} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.states}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.names}</p>
      <DocTable caption={c.keysCaption} head={c.keysHead} rows={c.keys} />
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
