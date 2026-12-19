import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { NativeDateDemo } from '../demos/NativeDateDemo';
import { getToc } from '../toc';

const code = {
  ko: `<label for="date">행사 날짜</label>
<input id="date" type="text" inputmode="numeric" autocomplete="off"
       aria-describedby="date-hint date-error" aria-invalid="true" />
<button type="button" aria-haspopup="dialog">달력 열기</button>
<p id="date-hint">형식: 연도-월-일 (예: 2028-02-29)</p>
<p id="date-error" role="alert">“2027-02-29”은(는) 달력에 없는 날짜입니다.</p>`,
  en: `<label for="date">Event date</label>
<input id="date" type="text" inputmode="numeric" autocomplete="off"
       aria-describedby="date-hint date-error" aria-invalid="true" />
<button type="button" aria-haspopup="dialog">Open calendar</button>
<p id="date-hint">Format: year-month-day (for example 2028-02-29)</p>
<p id="date-error" role="alert">“2027-02-29” is not a date on the calendar.</p>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        날짜 고르기의 기본은 글자 입력입니다. 보이는 라벨, 미리 알려 주는 형식, 틀렸을 때의 이유를
        입력 칸에 잇습니다(
        <PageLink locale={locale} id="input-purpose" />
        ). 달력은 요일을 보며 골라야 하는 사용자를 위한 추가 수단이고, 달력 없이도 과업이 끝나야
        합니다.
      </>
    ),
    native:
      '가장 먼저 검토할 것은 네이티브 날짜 입력입니다. 형식 안내, 키보드 조작, 달력, 터치 화면의 선택 화면을 브라우저가 맡습니다. 아래 표의 비용을 받아들일 수 있다면 직접 만들지 않습니다.',
    caption: '네이티브 날짜 입력과 직접 만든 날짜 칸',
    head: ['견줄 것', '네이티브 input type="date"', '글자 입력 + 직접 만든 달력'],
    rows: [
      ['형식', '브라우저와 기기 설정이 정한다. 작성자가 바꿀 수 없다', '작성자가 정하고 안내한다'],
      [
        '달력과 키',
        '브라우저의 것. 브라우저마다 모양과 키가 다르다',
        '모두 작성자가 구현하고 검증한다',
      ],
      ['범위와 검증', 'min · max와 validity', '직접 검사하고 이유를 알린다'],
      ['터치 화면', '운영체제의 날짜 선택 화면', '직접 만든 달력을 손가락으로 누를 수 있어야 한다'],
      ['값', '언제나 연도-월-일 문자열', '작성자가 같은 형식으로 맞춘다'],
    ],
    after:
      '아래 칸은 label과 min · max만 준 네이티브 입력입니다. 페이지가 더한 키 처리가 없습니다.',
    custom:
      '디자인이나 형식 요구 때문에 직접 만든다면 글자 입력에서 시작합니다. 형식은 placeholder가 아니라 늘 보이는 글로 알리고, 오류는 무엇이 틀렸고 어떻게 고치는지를 말합니다.',
    codeLabel: '라벨 · 형식 · 오류를 이은 날짜 칸',
    timing:
      '검사는 칸을 떠날 때와 Enter를 누를 때 합니다. 글자 하나를 칠 때마다 오류를 띄우면 “2028-0”까지 친 사용자에게 틀렸다고 말하게 됩니다. 오류가 이미 보이는 동안에는 고치는 즉시 다시 검사해 사라지게 하되, 어느 경우에도 초점을 옮기지 않습니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        The basis of choosing a date is typing. Tie a visible label, a format told in advance, and
        the reason when wrong to the input (<PageLink locale={locale} id="input-purpose" />
        ). The calendar is an added means for users who need to choose while seeing weekdays, and
        the task must finish without it.
      </>
    ),
    native:
      'The first thing to consider is the native date input. The browser handles the format hint, keyboard operation, the calendar, and the picker on touch screens. If the costs in the table below are acceptable, do not build your own.',
    caption: 'The native date input and a hand-built date field',
    head: ['Compared', 'Native input type="date"', 'Text entry plus a hand-built calendar'],
    rows: [
      [
        'Format',
        'Set by the browser and device settings; the author cannot change it',
        'Set and explained by the author',
      ],
      [
        'Calendar and keys',
        'The browser’s; look and keys differ by browser',
        'All implemented and verified by the author',
      ],
      ['Range and validation', 'min, max, and validity', 'Checked by hand, with the reason told'],
      [
        'Touch screens',
        'The operating system’s date picker',
        'The hand-built calendar must be pressable with a finger',
      ],
      ['Value', 'Always a year-month-day string', 'The author matches the same format'],
    ],
    after:
      'The field below is a native input given only a label and min and max. The page added no key handling.',
    custom:
      'If design or format requirements call for building your own, start from text entry. Tell the format in always-visible text, not a placeholder, and have the error say what is wrong and how to fix it.',
    codeLabel: 'A date field with label, format, and error tied together',
    timing:
      'Validate when leaving the field and on Enter. Raising an error on every keystroke tells a user who has typed “2028-0” that it is wrong. While an error is already shown, recheck as soon as it is fixed so it goes away, but in no case move focus.',
  },
};

export const InputSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.input.id}>
      <DocH2 {...toc.input} />
      <p>{c.intro(locale)}</p>
      <p>{c.native}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <NativeDateDemo />
      <p>{c.custom}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.timing}</p>
    </section>
  );
};
