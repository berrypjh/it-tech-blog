'use client';

import { useId } from 'react';

import { useLang } from '@it-tech-blog/utils';

import { controlClass } from '@/components/widgets/shared/styles';

import { SessionGrid } from '../../shared/SessionGrid';
import type { SessionGridState } from '../../shared/useSessionGrid';

const content = {
  ko: {
    range: (total: number, from: number, to: number) =>
      total ? `전체 ${total}개 가운데 ${from}~${to}번째 행을 그렸습니다.` : '그릴 행이 없습니다.',
    previous: (size: number) => `이전 ${size}개`,
    next: (size: number) => `다음 ${size}개`,
    reset: '처음 상태로',
  },
  en: {
    range: (total: number, from: number, to: number) =>
      total ? `Rendered rows ${from} to ${to} of ${total}.` : 'There are no rows to render.',
    previous: (size: number) => `Previous ${size}`,
    next: (size: number) => `Next ${size}`,
    reset: 'Reset',
  },
};

/**
 * 렌더링 창이 있는 회차 격자와 그 창을 옮기는 버튼. 버튼은 화살표로 창을 옮길 수 없는 사용자의 대안이다.
 * 행이 모두 사라지면 초점은 "처음 상태로" 버튼이 받는다.
 */
export const WindowedGrid = ({
  grid,
  label,
  onReset,
}: {
  grid: SessionGridState;
  label: string;
  onReset?: () => void;
}) => {
  const c = useLang(content);
  const { first, size, ordered, visible } = grid;
  const resetId = useId();
  const atStart = first === 0;
  const atEnd = first + size >= ordered.length;

  return (
    <>
      <p className="text-xsm">{c.range(ordered.length, first + 1, first + visible.length)}</p>
      <SessionGrid
        grid={grid}
        label={label}
        onEmpty={() => document.getElementById(resetId)?.focus()}
      />
      <div className="flex flex-wrap gap-sm">
        <button
          type="button"
          aria-disabled={atStart ? true : undefined}
          onClick={() => grid.setStart(Math.max(0, first - size))}
          className={controlClass}
        >
          {c.previous(size)}
        </button>
        <button
          type="button"
          aria-disabled={atEnd ? true : undefined}
          onClick={() => !atEnd && grid.setStart(first + size)}
          className={controlClass}
        >
          {c.next(size)}
        </button>
        <button
          id={resetId}
          type="button"
          onClick={() => {
            grid.reset();
            onReset?.();
          }}
          className={controlClass}
        >
          {c.reset}
        </button>
      </div>
    </>
  );
};
