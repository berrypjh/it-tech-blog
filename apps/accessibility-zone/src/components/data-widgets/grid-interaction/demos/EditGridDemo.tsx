'use client';

import { useEffect, useRef, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { SessionGrid } from '../../shared/SessionGrid';
import { sessions } from '../../shared/sessions';
import { HEADER, useSessionGrid } from '../../shared/useSessionGrid';

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 격자에 들어가 화살표 · Home · End로 칸을 옮기세요. 좌석 칸에서 Enter나 F2로 편집해 Escape로 되돌리고, 다시 편집해 잘못된 값과 올바른 값을 차례로 확정합니다. 그다음 정렬하고, 행을 고르고, 지워 봅니다. 가상의 회차이고 아무것도 저장하지 않습니다.',
    label: '회차 편집 (교육 예시)',
    reset: '처음 상태로',
    observed: '페이지가 읽은 DOM과 상태',
    active: '활성 셀 (회차 ID · 열)',
    header: '헤더 행',
    stops: '격자 안의 tabindex="0"인 요소 수',
    sorted: 'aria-sort가 있는 헤더와 값',
    selected: 'aria-selected="true"인 행',
    order: '행의 순서',
    focus: 'document.activeElement',
    none: '없음',
    columns: ['선택', '회차', '행사장', '좌석', '삭제'],
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab into the grid and move among cells with the arrow keys, Home, and End. In a seats cell, edit with Enter or F2 and revert with Escape; edit again and confirm an invalid value, then a valid one. Then sort, select rows, and delete. The sessions are fictional and nothing is stored.',
    label: 'Edit sessions (teaching example)',
    reset: 'Reset',
    observed: 'DOM and state the page read',
    active: 'Active cell (session ID and column)',
    header: 'Header row',
    stops: 'Elements with tabindex="0" in the grid',
    sorted: 'Header with aria-sort and its value',
    selected: 'Rows with aria-selected="true"',
    order: 'Order of rows',
    focus: 'document.activeElement',
    none: 'None',
    columns: ['Select', 'Session', 'Venue', 'Seats', 'Delete'],
  },
};

type Read = { stops: number; sorted: string; selected: string; order: string };

/** 회차 다섯 개(S15~S19)의 편집 격자와, 그 격자의 DOM에서 읽은 값. */
export const EditGridDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const [initial] = useState(() => sessions(locale).slice(14, 19));
  const grid = useSessionGrid(initial);
  const box = useRef<HTMLDivElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({ stops: 0, sorted: '', selected: '', order: '' });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ids = (selector: string) =>
      [...el.querySelectorAll(selector)].map((cell) => cell.textContent).join(', ');
    const sorted = el.querySelector('[aria-sort]');
    setRead({
      stops: el.querySelectorAll('[role="grid"] [tabindex="0"]').length,
      sorted: sorted ? `${sorted.textContent} · ${sorted.getAttribute('aria-sort')}` : '',
      selected: ids('tr[aria-selected="true"] [role="rowheader"]'),
      order: ids('[role="rowheader"]'),
    });
    refresh();
  }, [grid.ordered, grid.sort, grid.selected, grid.active, focus, refresh]);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={box}>
        <SessionGrid grid={grid} label={c.label} onEmpty={() => reset.current?.focus()} />
      </div>
      <div>
        <button ref={reset} type="button" onClick={grid.reset} className={controlClass}>
          {c.reset}
        </button>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [
            c.active,
            `${grid.active.rowId === HEADER ? c.header : grid.active.rowId} · ${c.columns[grid.active.col]}`,
          ],
          [c.stops, String(read.stops)],
          [c.sorted, read.sorted || c.none],
          [c.selected, read.selected || c.none],
          [c.order, read.order || c.none],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
