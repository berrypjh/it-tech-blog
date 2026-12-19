'use client';

import { useMemo, useState } from 'react';

import type { Session } from './sessions';

export type SortColumn = 'id' | 'seats';
export type Sort = { column: SortColumn; direction: 'ascending' | 'descending' };

/** 격자의 칸 하나. 행은 배열 위치가 아니라 회차 ID로 가리킨다. 헤더 행은 HEADER다. */
export type CellRef = { rowId: string; col: number };
export const HEADER = 'header';
export const COLUMN_COUNT = 5;
export const SEATS_COLUMN = 3;

const compare = (sort: Sort) => (a: Session, b: Session) => {
  const order = sort.column === 'seats' ? a.seats - b.seats : 0;
  return (order || a.id.localeCompare(b.id)) * (sort.direction === 'ascending' ? 1 : -1);
};

/**
 * 회차 격자의 상태. 자료 · 정렬 · 선택 · 활성 칸 · 렌더링 창을 따로 갖는다.
 * windowSize를 주면 정렬된 전체 가운데 그만큼만 렌더링한다.
 * focusRequest는 "이 칸에 초점을 달라"는 요청이고, 격자가 그 칸을 렌더링한 뒤에 처리한다.
 */
export const useSessionGrid = (initial: Session[], windowSize?: number) => {
  const [rows, setRows] = useState(initial);
  const [sort, setSort] = useState<Sort>({ column: 'id', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const [active, setActive] = useState<CellRef>({ rowId: HEADER, col: 1 });
  const [start, setStart] = useState(0);
  const [focusRequest, setFocusRequest] = useState<CellRef | null>(null);

  const ordered = useMemo(() => [...rows].sort(compare(sort)), [rows, sort]);
  const size = windowSize ?? ordered.length;
  const first = Math.max(0, Math.min(start, ordered.length - size));
  const visible = ordered.slice(first, first + size);

  return {
    rows,
    ordered,
    visible,
    first,
    size,
    sort,
    selected,
    active,
    focusRequest,
    setActive,
    setStart,
    setFocusRequest,
    toggleSort: (column: SortColumn) =>
      setSort({
        column,
        direction:
          sort.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending',
      }),
    toggleSelected: (id: string) =>
      setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]),
    select: (id: string) => setSelected(selected.includes(id) ? selected : [...selected, id]),
    setSeats: (id: string, seats: number) =>
      setRows(rows.map((row) => (row.id === id ? { ...row, seats } : row))),
    /** 행을 지우고 그 행의 선택도 푼다. 없는 ID를 선택으로 남기지 않는다. */
    remove: (id: string) => {
      setRows(rows.filter((row) => row.id !== id));
      setSelected(selected.filter((s) => s !== id));
    },
    reset: () => {
      setRows(initial);
      setSort({ column: 'id', direction: 'ascending' });
      setSelected([]);
      setActive({ rowId: HEADER, col: 1 });
      setStart(0);
      setFocusRequest(null);
    },
  };
};

export type SessionGridState = ReturnType<typeof useSessionGrid>;
