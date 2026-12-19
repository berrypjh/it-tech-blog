'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import {
  dialogActionsClass,
  dialogTitleClass,
  modalClass,
} from '@/components/overlays/shared/styles';
import { controlClass } from '@/components/widgets/shared/styles';

import {
  addDays,
  addMonths,
  clamp,
  type DateError,
  formatDate,
  formatMonth,
  MAX,
  MIN,
  monthWeeks,
  startOfWeek,
  TODAY,
  validate,
  weekdayNames,
} from '../dates';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '먼저 “행사 날짜” 칸에 2028-02-28을 직접 넣고 Tab으로 나가 보세요. 2027-02-29, 2028-04-01, 빈 값도 넣어 봅니다. 그다음 달력을 열어 화살표 · Home · End · Page Up · Page Down으로 옮기고 Enter로 고르거나 Escape로 닫습니다. 가상의 행사이고, “오늘”은 교육용으로 고정한 날짜입니다. 아무것도 저장하지 않습니다.',
    label: '행사 날짜',
    hint: `형식: 연도-월-일 (예: 2028-02-29). ${MIN}부터 ${MAX}까지 고를 수 있습니다. 비워 둘 수 있습니다.`,
    errors: {
      format: () => '날짜를 2028-02-29처럼 연도-월-일로 적어 주세요.',
      invalid: (text: string) => `“${text}”은(는) 달력에 없는 날짜입니다. 월과 일을 확인해 주세요.`,
      range: () => `${MIN}부터 ${MAX}까지의 날짜만 고를 수 있습니다.`,
    },
    open: '달력 열기',
    weekStart: '주 시작 요일',
    weekStarts: ['일요일', '월요일'],
    title: '행사 날짜 고르기',
    previous: '이전 달',
    next: '다음 달',
    today: '오늘',
    cancel: '취소',
    keys: '화살표로 날짜를 옮기고 Enter로 고릅니다. Escape는 고르지 않고 닫습니다.',
    committed: (iso: string, full: string) => `확정한 날짜: ${iso} (${full})`,
    nothing: '확정한 날짜: 없음',
    observed: '페이지가 읽은 DOM과 상태',
    value: '입력 칸의 value',
    invalid: '입력 칸의 aria-invalid',
    dialog: '달력 대화상자의 open',
    focusDate: '키보드 탐색 날짜 (tabindex="0"인 칸)',
    selected: 'aria-selected="true"인 칸',
    current: 'aria-current="date"인 칸',
    stops: '달력 안의 tabindex="0"인 날짜 칸의 수',
    focus: 'document.activeElement',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'First type 2028-02-28 into the “Event date” field and Tab away. Also try 2027-02-29, 2028-04-01, and an empty value. Then open the calendar, move with the arrow keys, Home, End, Page Up, and Page Down, and choose with Enter or close with Escape. The event is fictional, “today” is a date fixed for teaching, and nothing is stored.',
    label: 'Event date',
    hint: `Format: year-month-day (for example 2028-02-29). You can choose from ${MIN} through ${MAX}. It may be left empty.`,
    errors: {
      format: () => 'Write the date as year-month-day, like 2028-02-29.',
      invalid: (text: string) =>
        `“${text}” is not a date on the calendar. Check the month and day.`,
      range: () => `Only dates from ${MIN} through ${MAX} can be chosen.`,
    },
    open: 'Open calendar',
    weekStart: 'Week starts on',
    weekStarts: ['Sunday', 'Monday'],
    title: 'Choose the event date',
    previous: 'Previous month',
    next: 'Next month',
    today: 'today',
    cancel: 'Cancel',
    keys: 'Move among dates with the arrow keys and choose with Enter. Escape closes without choosing.',
    committed: (iso: string, full: string) => `Committed date: ${iso} (${full})`,
    nothing: 'Committed date: none',
    observed: 'DOM and state the page read',
    value: 'value of the input',
    invalid: 'aria-invalid of the input',
    dialog: 'open of the calendar dialog',
    focusDate: 'Keyboard navigation date (cell with tabindex="0")',
    selected: 'Cell with aria-selected="true"',
    current: 'Cell with aria-current="date"',
    stops: 'Date cells with tabindex="0" in the calendar',
    focus: 'document.activeElement',
    none: 'None',
  },
};

type Read = { invalid: string; stop: string; selected: string; current: string; stops: number };

const fieldClass =
  'w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm';

/**
 * 직접 입력으로 끝낼 수 있는 날짜 칸과, 그 위에 더한 달력 대화상자.
 * 값은 시각 없는 문자열이고, 달력은 네이티브 dialog 안의 grid라 Tab은 날짜 칸 하나에만 멈춘다.
 */
export const DateFieldDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const baseId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const moveFocus = useRef(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<DateError>('');
  const [value, setValue] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [focusDate, setFocusDate] = useState(TODAY);
  const [weekStart, setWeekStart] = useState(0);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({
    invalid: '',
    stop: '',
    selected: '',
    current: '',
    stops: 0,
  });
  const dayId = (iso: string) => `${baseId}-${iso}`;
  const month = focusDate.slice(0, 7);

  useEffect(() => {
    if (!moveFocus.current || !isOpen) return;
    moveFocus.current = false;
    document.getElementById(`${baseId}-${focusDate}`)?.focus();
  }, [focusDate, isOpen, baseId]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const label = (selector: string) =>
      el.querySelector(selector)?.getAttribute('aria-label') ?? '';
    setRead({
      invalid: field.current?.getAttribute('aria-invalid') ?? '',
      stop: label('td[tabindex="0"]'),
      selected: label('td[aria-selected="true"]'),
      current: label('td[aria-current="date"]'),
      stops: el.querySelectorAll('td[tabindex="0"]').length,
    });
    refresh();
  }, [focusDate, value, error, isOpen, weekStart, focus, refresh]);

  const check = (next: string) => {
    const result = validate(next);
    setError(result.error);
    setValue(result.value);
  };

  const open = () => {
    setFocusDate(value ?? clamp(TODAY));
    moveFocus.current = true;
    dialog.current?.showModal();
    setIsOpen(true);
  };

  /** 날짜를 확정하고 닫는다. 초점은 브라우저가 달력을 연 버튼으로 돌려준다. */
  const pick = (iso: string) => {
    if (iso < MIN || iso > MAX) return;
    setValue(iso);
    setText(iso);
    setError('');
    dialog.current?.close();
  };

  /** 범위 끝에서 날짜가 그대로면 아무것도 하지 않는다. 초점 요청을 남겨 두지 않는다. */
  const moveTo = (iso: string) => {
    const next = clamp(iso);
    if (next === focusDate) return;
    moveFocus.current = true;
    setFocusDate(next);
  };

  const onGridKeyDown = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const { key } = event;
    const weekFirst = startOfWeek(focusDate, weekStart);
    const moves: Record<string, string> = {
      ArrowLeft: addDays(focusDate, -1),
      ArrowRight: addDays(focusDate, 1),
      ArrowUp: addDays(focusDate, -7),
      ArrowDown: addDays(focusDate, 7),
      Home: weekFirst,
      End: addDays(weekFirst, 6),
      PageUp: addMonths(focusDate, -1),
      PageDown: addMonths(focusDate, 1),
    };
    if (key in moves) moveTo(moves[key]);
    else if (key === 'Enter' || key === ' ') pick(focusDate);
    else return;
    event.preventDefault();
  };

  const errorText = error ? c.errors[error](text.trim()) : '';

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-xs text-xsm">
        <label htmlFor={`${baseId}-field`}>{c.label}</label>
        <div className="flex flex-wrap items-center gap-sm">
          <input
            id={`${baseId}-field`}
            ref={field}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={text}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${baseId}-hint ${baseId}-error`}
            onChange={(event) => {
              setText(event.target.value);
              if (error) check(event.target.value);
            }}
            onBlur={() => check(text)}
            onKeyDown={(event) => {
              const { key } = event;
              if (key === 'Enter') check(text);
            }}
            className={fieldClass}
          />
          <button type="button" aria-haspopup="dialog" onClick={open} className={controlClass}>
            {c.open}
          </button>
        </div>
        <p id={`${baseId}-hint`} className="text-text-light">
          {c.hint}
        </p>
        <p id={`${baseId}-error`} role="alert">
          {errorText}
        </p>
      </div>
      <p className="text-xsm">
        {value ? c.committed(value, formatDate(value, locale)) : c.nothing}
      </p>
      <div className="flex flex-col gap-xs text-xsm">
        <label htmlFor={`${baseId}-week`}>{c.weekStart}</label>
        <select
          id={`${baseId}-week`}
          value={weekStart}
          onChange={(event) => setWeekStart(Number(event.target.value))}
          className={fieldClass}
        >
          {c.weekStarts.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${baseId}-title`}
        onClose={() => setIsOpen(false)}
        className={modalClass}
      >
        <h3 id={`${baseId}-title`} className={dialogTitleClass}>
          {c.title}
        </h3>
        <div className="my-md flex flex-wrap items-center justify-between gap-sm">
          <button
            type="button"
            aria-disabled={month === MIN.slice(0, 7) ? true : undefined}
            onClick={() =>
              month !== MIN.slice(0, 7) && setFocusDate(clamp(addMonths(focusDate, -1)))
            }
            className={controlClass}
          >
            {c.previous}
          </button>
          <p id={`${baseId}-month`} aria-live="polite" className="font-semiBold text-text-default">
            {formatMonth(focusDate, locale)}
          </p>
          <button
            type="button"
            aria-disabled={month === MAX.slice(0, 7) ? true : undefined}
            onClick={() =>
              month !== MAX.slice(0, 7) && setFocusDate(clamp(addMonths(focusDate, 1)))
            }
            className={controlClass}
          >
            {c.next}
          </button>
        </div>
        <table
          role="grid"
          aria-labelledby={`${baseId}-month`}
          onKeyDown={onGridKeyDown}
          className="w-full border-collapse text-center"
        >
          <thead>
            <tr>
              {weekdayNames(locale, weekStart).map((name) => (
                <th key={name.long} scope="col" abbr={name.long} className="p-xs text-text-light">
                  {name.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthWeeks(focusDate, weekStart).map((week, w) => (
              <tr key={w}>
                {week.map((day, d) => {
                  if (!day) return <td key={d} />;
                  const disabled = day < MIN || day > MAX;
                  const isToday = day === TODAY;
                  return (
                    <td
                      key={d}
                      id={dayId(day)}
                      role="gridcell"
                      tabIndex={day === focusDate ? 0 : -1}
                      aria-label={`${formatDate(day, locale)}${isToday ? `, ${c.today}` : ''}`}
                      aria-selected={day === value ? true : undefined}
                      aria-current={isToday ? 'date' : undefined}
                      aria-disabled={disabled ? true : undefined}
                      onFocus={() => !disabled && setFocusDate(day)}
                      onClick={() => pick(day)}
                      className={cx(
                        'rounded-xs border border-transparent p-xs',
                        disabled ? 'text-text-light line-through' : 'cursor-pointer',
                        day === value &&
                          'border-stroke-primary bg-[var(--ds-background-selected)] font-bold',
                        isToday && 'underline',
                      )}
                    >
                      {Number(day.slice(8))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-md text-text-light">{c.keys}</p>
        <form method="dialog" className={dialogActionsClass}>
          <button className={controlClass}>{c.cancel}</button>
        </form>
      </dialog>

      <ObservedPanel
        title={c.observed}
        rows={[
          [c.value, <code key="v">{text || '""'}</code>],
          [c.invalid, <code key="i">{read.invalid || c.none}</code>],
          [c.dialog, <code key="d">{String(isOpen)}</code>],
          [c.focusDate, read.stop || c.none],
          [c.selected, read.selected || c.none],
          [c.current, read.current || c.none],
          [c.stops, String(read.stops)],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
