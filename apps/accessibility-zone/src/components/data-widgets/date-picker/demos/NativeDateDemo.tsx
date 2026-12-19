'use client';

import { useId, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';

import { MAX, MIN } from '../dates';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '네이티브 날짜 입력에 키보드로 날짜를 넣어 보세요. 브라우저가 내놓는 달력이 있으면 열어 보고, 범위 밖의 날짜도 넣어 봅니다. 가상의 행사이고 아무것도 저장하지 않습니다.',
    label: '행사 날짜 (네이티브 입력)',
    hint: `${MIN}부터 ${MAX}까지 고를 수 있습니다.`,
    observed: '페이지가 읽은 DOM',
    value: 'input의 value',
    valid: 'validity.valid',
    range: '범위를 벗어났는지 (rangeUnderflow · rangeOverflow)',
    custom: '페이지가 추가한 키 처리',
    empty: '빈 값',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Enter a date into the native date input with the keyboard. If the browser offers a calendar, open it, and also try a date outside the range. The event is fictional and nothing is stored.',
    label: 'Event date (native input)',
    hint: `You can choose from ${MIN} through ${MAX}.`,
    observed: 'DOM the page read',
    value: 'value of the input',
    valid: 'validity.valid',
    range: 'Out of range (rangeUnderflow or rangeOverflow)',
    custom: 'Key handling added by the page',
    empty: 'Empty',
    none: 'None',
  },
};

/** label과 min · max만 준 네이티브 날짜 입력. 달력과 키는 브라우저의 것이다. */
export const NativeDateDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [read, setRead] = useState({ value: '', valid: true, range: false });

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-xs text-xsm">
        <label htmlFor={id}>{c.label}</label>
        <input
          id={id}
          type="date"
          min={MIN}
          max={MAX}
          aria-describedby={`${id}-hint`}
          onChange={({ target }) =>
            setRead({
              value: target.value,
              valid: target.validity.valid,
              range: target.validity.rangeUnderflow || target.validity.rangeOverflow,
            })
          }
          className="w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
        />
        <p id={`${id}-hint`} className="text-text-light">
          {c.hint}
        </p>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.value, <code key="v">{read.value || c.empty}</code>],
          [c.valid, <code key="a">{String(read.valid)}</code>],
          [c.range, <code key="r">{String(read.range)}</code>],
          [c.custom, c.none],
        ]}
      />
    </PracticeFrame>
  );
};
