'use client';

import { useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';

import { sessions } from '../../shared/sessions';
import { HEADER, useSessionGrid } from '../../shared/useSessionGrid';

import { useGridRead } from './useGridRead';
import { WindowedGrid } from './WindowedGrid';

const WINDOW = 6;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '회차 24개 가운데 6개만 그리는 격자입니다. 격자에 들어가 아래 화살표를 계속 눌러 그린 범위 밖으로 나가 보세요. “다음 6개”로 창을 옮긴 뒤 격자로 돌아가고, 정렬하고, 행을 지워 봅니다. 가상의 자료이고 아무것도 저장하지 않습니다.',
    label: '회차 격자 (일부만 그림, 교육 예시)',
    observed: '페이지가 읽은 DOM과 상태',
    total: '전체 자료의 행 수 (상태)',
    rendered: '문서에 있는 자료 행의 수 (DOM)',
    rowCount: '격자의 aria-rowcount',
    indexes: '그린 행의 aria-rowindex (처음~끝)',
    active: '활성 셀의 회차 ID (상태)',
    inDom: '그 행이 문서에 있는지',
    focus: 'document.activeElement',
    header: '헤더 행',
    yes: '예',
    no: '아니요',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'A grid that renders only 6 of 24 sessions. Enter the grid and keep pressing Down Arrow to go beyond the rendered range. Move the window with “Next 6” and return to the grid, sort, and delete rows. The data is fictional and nothing is stored.',
    label: 'Session grid (partly rendered, teaching example)',
    observed: 'DOM and state the page read',
    total: 'Rows in all the data (state)',
    rendered: 'Data rows in the document (DOM)',
    rowCount: 'aria-rowcount of the grid',
    indexes: 'aria-rowindex of rendered rows (first to last)',
    active: 'Session ID of the active cell (state)',
    inDom: 'Whether that row is in the document',
    focus: 'document.activeElement',
    header: 'Header row',
    yes: 'Yes',
    no: 'No',
    none: 'None',
  },
};

/** 전체 24행 가운데 6행만 그리는 격자. 전체 수와 문서의 행 수를 출처와 함께 나란히 보여 준다. */
export const VirtualGridDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const [initial] = useState(() => sessions(locale));
  const grid = useSessionGrid(initial, WINDOW);
  const [focus] = useActiveElement();
  const [box, read] = useGridRead([grid.ordered, grid.first, focus]);
  const header = grid.active.rowId === HEADER;
  const inDom = header || grid.visible.some((row) => row.id === grid.active.rowId);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={box} className="flex flex-col gap-md">
        <WindowedGrid grid={grid} label={c.label} />
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.total, String(grid.ordered.length)],
          [c.rendered, String(read.rows)],
          [c.rowCount, <code key="c">{read.rowCount || c.none}</code>],
          [c.indexes, read.rows ? `${read.firstIndex}~${read.lastIndex}` : c.none],
          [c.active, header ? c.header : grid.active.rowId],
          [c.inDom, inDom ? c.yes : c.no],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
