'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';

import { cellClass, headClass, type Session, sessions, tableClass } from '../../shared/sessions';

const COLUMNS = 4;

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 격자에 들어가 화살표로 칸을 옮기세요. 지역 행의 첫 칸에서 Enter를 누르거나 그 칸을 누르면 회차 행이 펼쳐지고 접힙니다. 다른 칸에서는 화살표가 옆 칸으로 옮기기만 합니다. 가상의 자료입니다.',
    label: '지역별 회차와 좌석 (교육 예시)',
    head: ['지역 · 회차', '행사장', '날짜', '좌석'],
    total: (count: number) => `회차 ${count}개`,
    observed: '페이지가 읽은 DOM과 상태',
    active: '활성 셀 (행 · 열)',
    focus: 'document.activeElement',
    open: 'aria-expanded="true"인 행',
    rows: '문서에 있는 자료 행의 수',
    stops: '격자 안의 tabindex="0"인 칸의 수',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab into the grid and move among cells with the arrow keys. On the first cell of a region row, press Enter or press the cell to expand and collapse its session rows. On other cells the arrow keys only move to the next cell. The data is fictional.',
    label: 'Sessions and seats by region (teaching example)',
    head: ['Region and session', 'Venue', 'Date', 'Seats'],
    total: (count: number) => `${count} sessions`,
    observed: 'DOM and state the page read',
    active: 'Active cell (row and column)',
    focus: 'document.activeElement',
    open: 'Rows with aria-expanded="true"',
    rows: 'Data rows in the document',
    stops: 'Cells with tabindex="0" in the grid',
    none: 'None',
  },
};

type Row = { id: string; cells: string[]; level: 1 | 2; position: number; setSize: number };
type Read = { open: string; rows: number; stops: number };

/**
 * 셀 중심 초점의 작은 treegrid. 화살표 · Home · End는 언제나 칸을 옮기고,
 * 펼침과 접힘은 부모 행의 첫 칸에서 Enter나 누르기로만 한다. aria-expanded는 부모 행에만 있다.
 */
export const SessionTreegridDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const baseId = useId();
  const [data] = useState(() => sessions(locale).slice(0, 16));
  const regions = [...new Set(data.map((session) => session.region))];
  const [expanded, setExpanded] = useState<string[]>([]);
  const [active, setActive] = useState({ rowId: 'region-1', col: 0 });
  const box = useRef<HTMLDivElement>(null);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({ open: '', rows: 0, stops: 0 });

  const child = (session: Session, i: number, all: Session[]): Row => ({
    id: session.id,
    cells: [session.id, session.venue, session.date, String(session.seats)],
    level: 2,
    position: i + 1,
    setSize: all.length,
  });
  const rows: Row[] = regions.flatMap((region, r) => {
    const inRegion = data.filter((session) => session.region === region);
    const seats = inRegion.reduce((sum, session) => sum + session.seats, 0);
    const id = `region-${r + 1}`;
    const parent: Row = {
      id,
      cells: [region, c.total(inRegion.length), '', String(seats)],
      level: 1,
      position: r + 1,
      setSize: regions.length,
    };
    return [parent, ...(expanded.includes(id) ? inRegion.map(child) : [])];
  });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    setRead({
      open: [...el.querySelectorAll('tr[aria-expanded="true"] td:first-child')]
        .map((cell) => cell.textContent?.replace(/^[▸▾]\s*/, ''))
        .join(', '),
      rows: el.querySelectorAll('tbody tr').length,
      stops: el.querySelectorAll('[role="treegrid"] [tabindex="0"]').length,
    });
    refresh();
  }, [expanded, active, focus, refresh]);

  const toggle = (id: string) =>
    setExpanded(expanded.includes(id) ? expanded.filter((item) => item !== id) : [...expanded, id]);

  const focusCell = (rowId: string | undefined, col: number) => {
    if (rowId) document.getElementById(`${baseId}-${rowId}-${col}`)?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const index = rows.findIndex((row) => row.id === active.rowId);
    const { key } = event;
    if (key === 'ArrowRight') focusCell(active.rowId, Math.min(active.col + 1, COLUMNS - 1));
    else if (key === 'ArrowLeft') focusCell(active.rowId, Math.max(active.col - 1, 0));
    else if (key === 'ArrowDown') focusCell(rows[index + 1]?.id, active.col);
    else if (key === 'ArrowUp') focusCell(rows[index - 1]?.id, active.col);
    else if (key === 'Home') focusCell(active.rowId, 0);
    else if (key === 'End') focusCell(active.rowId, COLUMNS - 1);
    else if (key === 'Enter' && active.col === 0 && rows[index]?.level === 1) toggle(active.rowId);
    else return;
    event.preventDefault();
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={box} className="overflow-x-auto">
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role -- table에 treegrid 역할은 ARIA in HTML이 허용한다 */}
        <table role="treegrid" aria-label={c.label} onKeyDown={onKeyDown} className={tableClass}>
          <thead>
            <tr role="row">
              {c.head.map((label) => (
                <th key={label} role="columnheader" scope="col" className={headClass}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const parent = row.level === 1;
              const open = expanded.includes(row.id);
              return (
                <tr
                  key={row.id}
                  role="row"
                  aria-level={row.level}
                  aria-posinset={row.position}
                  aria-setsize={row.setSize}
                  aria-expanded={parent ? open : undefined}
                >
                  {row.cells.map((text, col) => (
                    <td
                      key={col}
                      id={`${baseId}-${row.id}-${col}`}
                      role="gridcell"
                      tabIndex={row.id === active.rowId && col === active.col ? 0 : -1}
                      onFocus={() => setActive({ rowId: row.id, col })}
                      onClick={parent && col === 0 ? () => toggle(row.id) : undefined}
                      className={`${cellClass} ${parent ? 'font-semiBold text-text-default' : ''} ${
                        parent && col === 0 ? 'cursor-pointer' : ''
                      } ${!parent && col === 0 ? 'pl-xl' : ''}`}
                    >
                      {parent && col === 0 && <span aria-hidden="true">{open ? '▾ ' : '▸ '}</span>}
                      {text}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.active, `${active.rowId} · ${c.head[active.col]}`],
          [c.focus, <code key="f">{focus}</code>],
          [c.open, read.open || c.none],
          [c.rows, String(read.rows)],
          [c.stops, String(read.stops)],
        ]}
      />
    </PracticeFrame>
  );
};
