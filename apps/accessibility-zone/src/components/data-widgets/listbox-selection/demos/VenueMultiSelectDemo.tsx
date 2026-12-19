'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import type { ListOption } from '@/components/keyboard/shared/optionList';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { type MultiState, removeSelected, toggleSelected, visibleOptions } from '../multiList';

import { MultiListbox } from './MultiListbox';

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 목록에 들어가 화살표 · Home · End로 움직이고 Space로 여러 행사장을 켜고 끄세요. Tab으로 나갔다가 다시 들어오고, 이름으로 거르고, 선택한 행사장을 지워 봅니다. 가상의 행사장이고 아무것도 저장하지 않습니다.',
    venues: ['A홀', 'B홀', 'C홀', '대강당', '세미나실', '야외 무대', '온라인'],
    filter: '행사장 이름으로 거르기',
    list: '행사장 (여러 곳 선택)',
    empty: '맞는 행사장이 없습니다.',
    chosen: (names: string) => `선택한 행사장: ${names}`,
    nothing: '선택한 행사장: 없음',
    remove: '선택한 행사장 삭제',
    reset: '처음 상태로',
    observed: '페이지가 읽은 DOM과 상태',
    focus: 'document.activeElement',
    stop: 'tabindex="0"인 항목',
    selected: 'aria-selected="true"인 항목',
    unselected: 'aria-selected="false"인 항목의 수',
    hidden: '걸러져 보이지 않는 선택',
    multi: 'aria-multiselectable',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab into the list, move with the arrow keys, Home, and End, and toggle several venues with Space. Tab out and back in, filter by name, and delete the selected venues. The venues are fictional and nothing is stored.',
    venues: [
      'Hall A',
      'Hall B',
      'Hall C',
      'Main auditorium',
      'Seminar room',
      'Outdoor stage',
      'Online',
    ],
    filter: 'Filter venues by name',
    list: 'Venues (choose several)',
    empty: 'No venue matches.',
    chosen: (names: string) => `Selected venues: ${names}`,
    nothing: 'Selected venues: none',
    remove: 'Delete selected venues',
    reset: 'Reset',
    observed: 'DOM and state the page read',
    focus: 'document.activeElement',
    stop: 'Option with tabindex="0"',
    selected: 'Options with aria-selected="true"',
    unselected: 'Number of options with aria-selected="false"',
    hidden: 'Selections hidden by the filter',
    multi: 'aria-multiselectable',
    none: 'None',
  },
};

const initial = (labels: string[]): MultiState => ({
  options: labels.map((label, i): ListOption => ({ id: `venue-${i + 1}`, label })),
  selectedIds: [],
});

type Read = { stop: string; selected: string; unselected: number; multi: string };

/** 다중 선택 listbox와 그 밖의 거르기 입력 · 삭제 버튼. 관찰 값은 화면에 놓인 DOM에서 읽는다. */
export const VenueMultiSelectDemo = () => {
  const c = useLang(content);
  const filterId = useId();
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(() => initial(c.venues));
  const [query, setQuery] = useState('');
  const [active, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({ stop: '', selected: '', unselected: 0, multi: '' });
  const visible = visibleOptions(state.options, query);
  const labelsOf = (ids: string[]) =>
    state.options.filter((option) => ids.includes(option.id)).map((option) => option.label);
  const hidden = state.selectedIds.filter((id) => !visible.some((option) => option.id === id));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const texts = (selector: string) =>
      [...el.querySelectorAll(selector)].map((option) => option.textContent);
    setRead({
      stop: texts('[role="option"][tabindex="0"]').join(', '),
      selected: texts('[role="option"][aria-selected="true"]').join(', '),
      unselected: texts('[role="option"][aria-selected="false"]').length,
      multi: el.querySelector('[role="listbox"]')?.getAttribute('aria-multiselectable') ?? '',
    });
    refresh();
  }, [state, query, active, refresh]);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-xs text-xsm">
        <label htmlFor={filterId}>{c.filter}</label>
        <input
          id={filterId}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          className="w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
        />
      </div>
      <div ref={box}>
        {visible.length ? (
          <MultiListbox
            label={c.list}
            options={visible}
            selectedIds={state.selectedIds}
            onToggle={(id) => setState(toggleSelected(state, id))}
          />
        ) : (
          <p className="rounded-sm border border-stroke-light p-md text-xsm">{c.empty}</p>
        )}
      </div>
      <p className="text-xsm">
        {state.selectedIds.length ? c.chosen(labelsOf(state.selectedIds).join(', ')) : c.nothing}
      </p>
      <div className="flex flex-wrap gap-sm">
        <button
          type="button"
          aria-disabled={state.selectedIds.length ? undefined : true}
          onClick={() => setState(removeSelected(state))}
          className={controlClass}
        >
          {c.remove}
        </button>
        <button
          type="button"
          onClick={() => {
            setState(initial(c.venues));
            setQuery('');
          }}
          className={controlClass}
        >
          {c.reset}
        </button>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.focus, <code key="f">{active}</code>],
          [c.stop, read.stop || c.none],
          [c.selected, read.selected || c.none],
          [c.unselected, String(read.unselected)],
          [c.hidden, labelsOf(hidden).join(', ') || c.none],
          [c.multi, <code key="m">{read.multi || c.none}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
