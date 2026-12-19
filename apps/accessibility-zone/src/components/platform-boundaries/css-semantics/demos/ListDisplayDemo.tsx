'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';

type Mode = 'default' | 'contents' | 'none';

const modes: Mode[] = ['default', 'contents', 'none'];
const modeClass: Record<Mode, string> = { default: '', contents: 'contents', none: 'hidden' };

const content = {
  ko: {
    practice: '실습',
    instructions:
      '목록 요소에 적용할 display를 하나씩 골라 DOM과 박스가 어떻게 달라지는지 보세요. 바꾸는 것은 목록 요소의 display 하나뿐입니다. 가상의 준비물입니다.',
    legend: '목록 요소(ul)에 적용할 display',
    options: { default: '기본값', contents: 'contents', none: 'none' },
    applied: (mode: string) => `지금 적용: ${mode}`,
    list: 'S17 준비물 (교육 예시)',
    items: ['신분증', '노트북', '충전기'],
    observed: '페이지가 읽은 DOM과 박스',
    dom: 'DOM의 ul 수 / li 수',
    display: 'ul의 계산된 display',
    ownBoxes: 'ul 자신의 박스 수',
    itemBoxes: '첫 li의 박스 수',
    note: '이 값은 DOM과 레이아웃에서 읽었습니다. 브라우저가 이 목록을 목록으로 노출하는지, 보조기술이 항목 수를 알려 주는지는 여기 나오지 않습니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Choose the display applied to the list element one at a time and see how the DOM and the boxes change. The only thing that changes is the list element’s display. The items are fictional.',
    legend: 'display applied to the list element (ul)',
    options: { default: 'Default', contents: 'contents', none: 'none' },
    applied: (mode: string) => `Applied now: ${mode}`,
    list: 'What to bring to S17 (teaching example)',
    items: ['Photo ID', 'Laptop', 'Charger'],
    observed: 'DOM and boxes read by the page',
    dom: 'ul / li elements in the DOM',
    display: 'Computed display of the ul',
    ownBoxes: 'Boxes of the ul itself',
    itemBoxes: 'Boxes of the first li',
    note: 'These values are read from the DOM and the layout. Whether the browser exposes this list as a list, and whether assistive technology tells the item count, do not appear here.',
  },
};

type Reading = { lists: number; items: number; display: string; own: number; first: number };

/**
 * 17.4 실습 2. 대화형이 아닌 목록 요소 하나의 display만 바꾼다.
 * DOM의 요소 수, 계산된 display, 요소 자신의 박스와 자손의 박스를 따로 읽는다.
 */
export const ListDisplayDemo = () => {
  const c = useLang(content);
  const id = useId();
  const area = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('default');
  const [reading, setReading] = useState<Reading | null>(null);

  useEffect(() => {
    const list = area.current?.querySelector('ul');
    const first = list?.querySelector('li');
    if (!area.current || !list || !first) return;
    setReading({
      lists: area.current.querySelectorAll('ul').length,
      items: list.querySelectorAll('li').length,
      display: getComputedStyle(list).display,
      own: list.getClientRects().length,
      first: first.getClientRects().length,
    });
  }, [mode]);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-md text-xsm">
        <fieldset className="flex min-w-0 flex-wrap gap-x-lg gap-y-xs rounded-sm border border-stroke-light p-md">
          <legend className="px-xs">{c.legend}</legend>
          {modes.map((value) => (
            <label key={value} className="flex min-h-[2.75rem] items-center gap-sm">
              <input
                type="radio"
                name={`${id}-display`}
                className="h-5 w-5 shrink-0"
                checked={mode === value}
                onChange={() => setMode(value)}
              />
              {c.options[value]}
            </label>
          ))}
        </fieldset>
        <p className="font-semiBold text-text-default">{c.applied(c.options[mode])}</p>
        <div
          ref={area}
          className="min-h-[6rem] rounded-sm border border-dashed border-stroke-light p-md"
        >
          <ul
            aria-label={c.list}
            className={cx(
              'list-inside list-disc rounded-sm border border-stroke-primary p-md',
              modeClass[mode],
            )}
          >
            {c.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.dom, reading ? `${reading.lists} / ${reading.items}` : ''],
          [c.display, reading?.display ?? ''],
          [c.ownBoxes, reading?.own ?? ''],
          [c.itemBoxes, reading?.first ?? ''],
        ]}
      >
        <p className="mt-sm text-text-light">{c.note}</p>
      </ObservedPanel>
    </PracticeFrame>
  );
};
