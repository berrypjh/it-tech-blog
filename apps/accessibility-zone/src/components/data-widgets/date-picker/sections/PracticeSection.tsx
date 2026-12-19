import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { DateFieldDemo } from '../demos/DateFieldDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '2028-02-01부터 2028-03-15까지 고를 수 있는 날짜 칸입니다. 2028년은 윤년이라 2월 29일이 있습니다.',
    steps: [
      '입력 칸에 2028-02-28을 넣고 Tab으로 나갑니다. 달력을 열지 않고도 날짜가 확정됩니다.',
      '“달력 열기”를 누릅니다. 초점이 2월 28일 칸에 있습니다. 오른쪽 화살표를 두 번 눌러 29일을 지나 3월 1일로 갑니다. 달 이름이 바뀝니다.',
      'Page Up을 누릅니다. 2월 1일로 갑니다. 왼쪽 화살표를 눌러 범위의 처음에서 멈추는 것을 확인합니다.',
      'Home과 End로 주의 처음과 끝에 가 보고, Escape로 닫습니다. 값은 그대로이고 초점은 “달력 열기”에 있습니다.',
      '다시 열어 날짜를 옮기고 Enter로 고릅니다. 입력 칸의 값이 바뀌고 초점이 버튼으로 돌아옵니다.',
      '입력 칸에 2027-02-29, 2028-04-01, 2028/02/29를 차례로 넣어 이유가 각각 다른지 읽습니다. 칸을 비우면 오류 없이 “없음”이 됩니다.',
      '“주 시작 요일”을 월요일로 바꾸고 달력을 열어, Home이 월요일로 가고 확정한 날짜는 그대로인지 봅니다.',
    ],
    caption: '경계에서 기대하는 값 (교육 예시)',
    head: ['출발', '조작', '도착'],
    rows: [
      ['2028-02-28', '오른쪽 화살표', '2028-02-29 (윤년)'],
      ['2028-02-29', '오른쪽 화살표', '2028-03-01'],
      ['2028-03-01', 'Page Up', '2028-02-01'],
      ['2028-02-01', '왼쪽 화살표', '2028-02-01 (범위의 처음에서 멈춤)'],
      ['2028-03-15', '아래 화살표', '2028-03-15 (범위의 끝에서 멈춤)'],
      ['입력 2027-02-29', 'Tab으로 떠남', '달력에 없는 날짜라는 오류. 확정한 날짜 없음'],
      ['입력 2028-04-01', 'Tab으로 떠남', '범위를 벗어났다는 오류'],
    ],
    after:
      '범위 밖의 날짜는 달력에 줄을 그어 보여 주고 aria-disabled로 알립니다. 눌러도 고를 수 없고, 화살표는 범위의 처음과 끝에서 멈춥니다.',
  },
  en: {
    intro:
      'A date field that accepts 2028-02-01 through 2028-03-15. 2028 is a leap year, so February 29 exists.',
    steps: [
      'Type 2028-02-28 into the input and Tab away. The date is committed without opening the calendar.',
      'Press “Open calendar”. Focus is on the February 28 cell. Press Right Arrow twice to pass the 29th to March 1. The month name changes.',
      'Press Page Up. It goes to February 1. Press Left Arrow to confirm it stops at the start of the range.',
      'Go to the start and end of the week with Home and End, then close with Escape. The value is unchanged and focus is on “Open calendar”.',
      'Open it again, move to a date, and choose with Enter. The input’s value changes and focus returns to the button.',
      'Type 2027-02-29, 2028-04-01, and 2028/02/29 in turn and read whether the reasons differ. Emptying the field gives “none” without an error.',
      'Change “Week starts on” to Monday and open the calendar to see Home go to Monday while the committed date stays.',
    ],
    caption: 'Expected values at boundaries (teaching example)',
    head: ['From', 'Action', 'To'],
    rows: [
      ['2028-02-28', 'Right Arrow', '2028-02-29 (leap year)'],
      ['2028-02-29', 'Right Arrow', '2028-03-01'],
      ['2028-03-01', 'Page Up', '2028-02-01'],
      ['2028-02-01', 'Left Arrow', '2028-02-01 (stops at the start of the range)'],
      ['2028-03-15', 'Down Arrow', '2028-03-15 (stops at the end of the range)'],
      [
        'Typed 2027-02-29',
        'Leave with Tab',
        'Error saying the date is not on the calendar; no committed date',
      ],
      ['Typed 2028-04-01', 'Leave with Tab', 'Error saying it is out of range'],
    ],
    after:
      'Dates outside the range are shown struck through in the calendar and told with aria-disabled. Pressing them chooses nothing, and the arrow keys stop at the start and end of the range.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <DateFieldDemo />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
