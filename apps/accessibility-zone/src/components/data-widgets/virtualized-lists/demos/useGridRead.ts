'use client';

import { useEffect, useRef, useState } from 'react';

type GridRead = { rows: number; rowCount: string; firstIndex: string; lastIndex: string };

/** 격자의 DOM에서 실제 행 수와 aria-rowcount · aria-rowindex를 읽는다. deps가 바뀔 때마다 다시 읽는다. */
export const useGridRead = (deps: unknown[]) => {
  const box = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState<GridRead>({
    rows: 0,
    rowCount: '',
    firstIndex: '',
    lastIndex: '',
  });

  useEffect(() => {
    const rows = [...(box.current?.querySelectorAll('tbody tr') ?? [])];
    setRead({
      rows: rows.length,
      rowCount: box.current?.querySelector('[role="grid"]')?.getAttribute('aria-rowcount') ?? '',
      firstIndex: rows[0]?.getAttribute('aria-rowindex') ?? '',
      lastIndex: rows.at(-1)?.getAttribute('aria-rowindex') ?? '',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 호출한 쪽이 다시 읽을 때를 정한다
  }, deps);

  return [box, read] as const;
};
