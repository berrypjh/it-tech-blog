'use client';

import { useEffect, useId, useState } from 'react';

import { useLang } from '@it-tech-blog/utils';

import { neighborAfterRemoval } from '@/components/keyboard/shared/optionList';
import { controlClass } from '@/components/widgets/shared/styles';

import { cellClass, headClass, type Session, tableClass } from './sessions';
import {
  type CellRef,
  COLUMN_COUNT,
  HEADER,
  SEATS_COLUMN,
  type SessionGridState,
  type SortColumn,
} from './useSessionGrid';

const content = {
  ko: {
    columns: ['선택', '회차', '행사장', '좌석', '삭제'],
    select: (id: string) => `${id} 선택`,
    remove: (id: string) => `${id} 삭제`,
    editor: (id: string) => `${id} 좌석 수`,
    confirm: '확정',
    cancel: '취소',
    invalid: (value: string) => `좌석 수는 1부터 99까지의 숫자로 적습니다. 적은 값: “${value}”`,
    empty: '회차가 없습니다.',
    sorted: { ascending: '오름차순', descending: '내림차순' },
  },
  en: {
    columns: ['Select', 'Session', 'Venue', 'Seats', 'Delete'],
    select: (id: string) => `Select ${id}`,
    remove: (id: string) => `Delete ${id}`,
    editor: (id: string) => `Seats for ${id}`,
    confirm: 'Confirm',
    cancel: 'Cancel',
    invalid: (value: string) => `Write seats as a number from 1 to 99. You wrote: “${value}”`,
    empty: 'There are no sessions.',
    sorted: { ascending: 'ascending', descending: 'descending' },
  },
};

type Editing = { rowId: string; draft: string; error: string };

/** 포인터로 누를 때 편집기가 초점을 잃어 편집이 취소되지 않게 한다. */
const keepFocus = (event: React.MouseEvent) => event.preventDefault();

const sortColumns: Record<number, SortColumn> = { 1: 'id', [SEATS_COLUMN]: 'seats' };

/**
 * 회차 편집 격자. Tab은 격자에 한 번만 멈추고 화살표 · Home · End로 칸을 옮긴다.
 * 버튼 · 체크박스가 든 칸은 그 컨트롤이, 글자만 든 칸은 칸 자체가 초점을 받는다.
 * 좌석 칸은 Enter나 F2로 편집하고 Enter로 확정, Escape로 되돌린다. 편집 중에는 격자가 키를 맡지 않는다.
 * 행이 모두 사라지면 onEmpty로 초점을 받을 곳을 호출한 쪽에 맡긴다.
 */
export const SessionGrid = ({
  grid,
  label,
  onEmpty,
}: {
  grid: SessionGridState;
  label: string;
  onEmpty: () => void;
}) => {
  const c = useLang(content);
  const baseId = useId();
  const [editing, setEditing] = useState<Editing | null>(null);
  const { ordered, visible, first, size, active, focusRequest, setStart, setFocusRequest } = grid;
  const windowed = visible.length < ordered.length;
  const domId = (cell: CellRef) => `${baseId}-${cell.rowId}-${cell.col}`;
  const rendered = active.rowId === HEADER || visible.some((row) => row.id === active.rowId);
  const stop = rendered ? active : { rowId: visible[0]?.id ?? HEADER, col: active.col };

  /** 초점 요청을 처리한다. 대상이 렌더링 창 밖이면 먼저 창을 옮기고, 요소가 생긴 뒤에 초점을 준다. */
  useEffect(() => {
    if (!focusRequest) return;
    const element = document.getElementById(`${baseId}-${focusRequest.rowId}-${focusRequest.col}`);
    const index = ordered.findIndex((row) => row.id === focusRequest.rowId);
    if (element) element.focus();
    else if (index >= 0) return setStart(index < first ? index : index - size + 1);
    setFocusRequest(null);
  }, [focusRequest, ordered, first, size, baseId, setStart, setFocusRequest]);

  useEffect(() => {
    if (editing) document.getElementById(`${baseId}-editor`)?.focus();
  }, [editing?.rowId, baseId]); // eslint-disable-line react-hooks/exhaustive-deps -- 편집을 시작할 때만

  /** 초점을 받는 요소가 공통으로 갖는 속성. 활성 칸 하나만 Tab 순서에 든다. */
  const target = (cell: CellRef) => ({
    id: domId(cell),
    tabIndex: cell.rowId === stop.rowId && cell.col === stop.col ? 0 : -1,
    onFocus: () => grid.setActive(cell),
  });

  const startEdit = (row: Session) =>
    setEditing({ rowId: row.id, draft: String(row.seats), error: '' });

  const stopEdit = (rowId: string) => {
    setEditing(null);
    setFocusRequest({ rowId, col: SEATS_COLUMN });
  };

  const confirm = () => {
    if (!editing) return;
    const seats = Number(editing.draft);
    if (!/^\d+$/.test(editing.draft.trim()) || seats < 1 || seats > 99)
      return setEditing({ ...editing, error: c.invalid(editing.draft) });
    grid.setSeats(editing.rowId, seats);
    stopEdit(editing.rowId);
  };

  const remove = (id: string) => {
    const neighbor = neighborAfterRemoval(
      ordered.map((row) => row.id),
      id,
    );
    // 행을 지우기 전에, 이어받을 칸이 문서에 있으면 초점을 먼저 옮긴다.
    if (neighbor)
      document.getElementById(domId({ rowId: neighbor, col: COLUMN_COUNT - 1 }))?.focus();
    grid.remove(id);
    if (neighbor) setFocusRequest({ rowId: neighbor, col: COLUMN_COUNT - 1 });
    else {
      grid.setActive({ rowId: HEADER, col: active.col });
      onEmpty();
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (editing || event.metaKey || event.altKey || event.nativeEvent.isComposing) return;
    const { key } = event;
    const index = ordered.findIndex((row) => row.id === active.rowId);
    const header = active.rowId === HEADER;
    const cellAt = (rowId: string | undefined, col: number) => (rowId ? { rowId, col } : null);
    const moves: Record<string, CellRef | null> = event.ctrlKey
      ? {
          Home: { rowId: HEADER, col: 0 },
          End: cellAt(ordered.at(-1)?.id ?? HEADER, COLUMN_COUNT - 1),
        }
      : {
          ArrowRight: cellAt(active.rowId, Math.min(active.col + 1, COLUMN_COUNT - 1)),
          ArrowLeft: cellAt(active.rowId, Math.max(active.col - 1, 0)),
          ArrowDown: cellAt(header ? visible[0]?.id : ordered[index + 1]?.id, active.col),
          ArrowUp: header ? null : cellAt(index === 0 ? HEADER : ordered[index - 1].id, active.col),
          Home: cellAt(active.rowId, 0),
          End: cellAt(active.rowId, COLUMN_COUNT - 1),
        };
    if (key in moves) {
      event.preventDefault();
      if (moves[key]) setFocusRequest(moves[key]);
    } else if ((key === 'Enter' || key === 'F2') && !header && active.col === SEATS_COLUMN) {
      event.preventDefault();
      startEdit(ordered[index]);
    }
  };

  const onEditorKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing || !editing) return;
    const { key } = event;
    if (key === 'Enter') confirm();
    else if (key === 'Escape') stopEdit(editing.rowId);
    else return;
    event.preventDefault();
  };

  const headerCell = (col: number) => {
    const cell = { rowId: HEADER, col };
    const column = sortColumns[col];
    const sorted = column !== undefined && grid.sort.column === column;
    return (
      <th
        key={col}
        role="columnheader"
        scope="col"
        aria-sort={sorted ? grid.sort.direction : undefined}
        className={headClass}
        {...(column ? {} : target(cell))}
      >
        {column ? (
          <button
            type="button"
            {...target(cell)}
            onClick={() => grid.toggleSort(column)}
            className={controlClass}
          >
            {c.columns[col]}
            {sorted && <span className="text-text-light"> ({c.sorted[grid.sort.direction]})</span>}
          </button>
        ) : (
          c.columns[col]
        )}
      </th>
    );
  };

  const seatsCell = (row: Session) => {
    const cell = { rowId: row.id, col: SEATS_COLUMN };
    if (editing?.rowId !== row.id)
      return (
        <td role="gridcell" className={cellClass} {...target(cell)} onClick={() => startEdit(row)}>
          {row.seats}
        </td>
      );
    return (
      <td
        role="gridcell"
        className={cellClass}
        {...target(cell)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget) && document.hasFocus())
            setEditing(null);
        }}
      >
        <div className="flex flex-wrap items-center gap-xs">
          <input
            id={`${baseId}-editor`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-label={c.editor(row.id)}
            aria-invalid={editing.error ? true : undefined}
            aria-describedby={editing.error ? `${baseId}-error` : undefined}
            value={editing.draft}
            onChange={(event) => setEditing({ ...editing, draft: event.target.value })}
            onKeyDown={onEditorKeyDown}
            className="w-16 rounded-sm border border-stroke-default bg-background-surface px-sm py-xs"
          />
          <button type="button" onMouseDown={keepFocus} onClick={confirm} className={controlClass}>
            {c.confirm}
          </button>
          <button
            type="button"
            onMouseDown={keepFocus}
            onClick={() => stopEdit(row.id)}
            className={controlClass}
          >
            {c.cancel}
          </button>
        </div>
        {editing.error && (
          <p id={`${baseId}-error`} role="alert" className="mt-xs">
            {editing.error}
          </p>
        )}
      </td>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table
        role="grid"
        aria-label={label}
        aria-rowcount={windowed ? ordered.length + 1 : undefined}
        onKeyDown={onKeyDown}
        className={tableClass}
      >
        <thead>
          <tr role="row" aria-rowindex={windowed ? 1 : undefined}>
            {c.columns.map((_, col) => headerCell(col))}
          </tr>
        </thead>
        <tbody>
          {visible.map((row, i) => (
            <tr
              key={row.id}
              role="row"
              aria-selected={grid.selected.includes(row.id)}
              aria-rowindex={windowed ? first + i + 2 : undefined}
            >
              <td role="gridcell" className={cellClass}>
                <input
                  type="checkbox"
                  aria-label={c.select(row.id)}
                  checked={grid.selected.includes(row.id)}
                  onChange={() => grid.toggleSelected(row.id)}
                  {...target({ rowId: row.id, col: 0 })}
                />
              </td>
              <th
                role="rowheader"
                scope="row"
                className={headClass}
                {...target({ rowId: row.id, col: 1 })}
              >
                {row.id}
              </th>
              <td role="gridcell" className={cellClass} {...target({ rowId: row.id, col: 2 })}>
                {row.venue}
              </td>
              {seatsCell(row)}
              <td role="gridcell" className={cellClass}>
                <button
                  type="button"
                  aria-label={c.remove(row.id)}
                  onClick={() => remove(row.id)}
                  className={controlClass}
                  {...target({ rowId: row.id, col: COLUMN_COUNT - 1 })}
                >
                  {c.columns[COLUMN_COUNT - 1]}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {ordered.length === 0 && <p className="p-sm text-xsm">{c.empty}</p>}
    </div>
  );
};
