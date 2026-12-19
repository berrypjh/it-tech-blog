'use client';

import { useEffect, useRef, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { neighborAfterRemoval } from '@/components/keyboard/shared/optionList';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buildTree, parentMap, type TreeNode, withChildren, withoutNode } from '../hierarchy';

import { TreeView } from './TreeView';

/** 자식을 늦게 받아 오는 지역(제주 · Jeju). */
const LAZY = 'region-3';

type Lazy = 'idle' | 'loading' | 'loaded' | 'empty' | 'error';

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 나무에 들어가 오른쪽 화살표로 펼치고, 한 번 더 눌러 안으로 들어가세요. 위아래로 움직이고 회차에서 Enter나 Space로 고른 뒤 왼쪽 화살표로 부모로 돌아가 접습니다. 마지막 지역은 자식을 가상 서버에서 받습니다. 가상의 자료이고 아무것도 저장하지 않습니다.',
    label: '지역별 회차 (교육 예시)',
    selected: (id: string) => `선택한 회차: ${id}`,
    hidden: ' (접혀서 보이지 않음)',
    nothing: '선택한 회차: 없음',
    remove: '선택한 회차 삭제',
    collapse: '모두 접기',
    reset: '처음 상태로',
    server: '가상 서버: 마지막 지역의 행사장',
    respond: { success: '성공 응답', empty: '빈 응답', failure: '실패 응답' },
    status: {
      idle: '',
      loading: '행사장을 불러오는 중',
      loaded: '',
      empty: '이 지역에는 등록된 행사장이 없습니다.',
      error: '행사장을 불러오지 못했습니다. 다시 펼치면 다시 시도합니다.',
    },
    lazy: {
      idle: '요청 없음',
      loading: '응답을 기다리는 중',
      loaded: '받음',
      empty: '받음 (자식 없음)',
      error: '실패',
    },
    observed: '페이지가 읽은 DOM과 상태',
    focus: 'document.activeElement',
    stop: 'tabindex="0"인 가지',
    open: 'aria-expanded="true"인 가지',
    leaves: 'aria-expanded가 없는 가지의 수',
    rendered: '문서에 있는 treeitem의 수',
    lazyRow: '마지막 지역의 자식',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab into the tree, expand with Right Arrow, and press it again to go inside. Move up and down, choose a session with Enter or Space, then go back to the parent with Left Arrow and collapse it. The last region gets its children from a simulated server. The data is fictional and nothing is stored.',
    label: 'Sessions by region (teaching example)',
    selected: (id: string) => `Selected session: ${id}`,
    hidden: ' (collapsed out of view)',
    nothing: 'Selected session: none',
    remove: 'Delete selected session',
    collapse: 'Collapse all',
    reset: 'Reset',
    server: 'Simulated server: venues of the last region',
    respond: { success: 'Success response', empty: 'Empty response', failure: 'Failure response' },
    status: {
      idle: '',
      loading: 'Loading venues',
      loaded: '',
      empty: 'This region has no registered venues.',
      error: 'Could not load venues. Expanding again retries.',
    },
    lazy: {
      idle: 'No request',
      loading: 'Waiting for a response',
      loaded: 'Received',
      empty: 'Received (no children)',
      error: 'Failed',
    },
    observed: 'DOM and state the page read',
    focus: 'document.activeElement',
    stop: 'Item with tabindex="0"',
    open: 'Items with aria-expanded="true"',
    leaves: 'Items without aria-expanded',
    rendered: 'treeitem elements in the document',
    lazyRow: 'Children of the last region',
    none: 'None',
  },
};

type Read = { stop: string; open: string; leaves: number; rendered: number; shown: boolean };

const labelOf = (item: Element) => item.querySelector(':scope > span')?.textContent ?? '';

/** 지역 → 행사장 → 회차 tree. 마지막 지역은 펼칠 때 자식을 요청하고, 응답은 사람이 버튼으로 보낸다. */
export const RegionTreeDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const [full] = useState(() => buildTree(locale));
  const start = () => withChildren(full, LAZY, []);
  const [tree, setTree] = useState<TreeNode[]>(start);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lazy, setLazy] = useState<Lazy>('idle');
  const box = useRef<HTMLDivElement>(null);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({
    stop: '',
    open: '',
    leaves: 0,
    rendered: 0,
    shown: false,
  });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const items = [...el.querySelectorAll('[role="treeitem"]')];
    const labels = (wanted: (item: Element) => boolean) =>
      items.filter(wanted).map(labelOf).join(', ');
    setRead({
      stop: labels((item) => item.getAttribute('tabindex') === '0'),
      open: labels((item) => item.getAttribute('aria-expanded') === 'true'),
      leaves: items.filter((item) => !item.hasAttribute('aria-expanded')).length,
      rendered: items.length,
      shown: items.some((item) => item.getAttribute('aria-selected') === 'true'),
    });
    refresh();
  }, [tree, expanded, activeId, selectedId, focus, refresh]);

  const close = (id: string) => setExpanded((open) => open.filter((item) => item !== id));

  const expand = (id: string, open: boolean) => {
    if (!open) return close(id);
    setExpanded([...expanded, id]);
    if (id === LAZY && (lazy === 'idle' || lazy === 'error')) setLazy('loading');
  };

  /** 응답을 반영한다. 기다리는 동안 사용자가 접었으면 자식만 채우고 다시 펼치지 않는다. */
  const respond = (kind: 'success' | 'empty' | 'failure') => {
    if (lazy !== 'loading') return;
    if (kind === 'success') {
      setTree(withChildren(tree, LAZY, full.find((node) => node.id === LAZY)?.children));
      return setLazy('loaded');
    }
    close(LAZY);
    if (kind === 'empty') setTree(withChildren(tree, LAZY, undefined));
    setLazy(kind === 'empty' ? 'empty' : 'error');
  };

  /** 선택한 회차를 지운다. 활성 가지였다면 다음 → 이전 형제 → 부모 순서로 넘긴다. */
  const remove = () => {
    if (!selectedId) return;
    const parents = parentMap(tree);
    const siblings = [...parents].filter(([, parent]) => parent === parents.get(selectedId));
    const neighbor = neighborAfterRemoval(
      siblings.map(([id]) => id),
      selectedId,
    );
    if (activeId === selectedId) setActiveId(neighbor ?? parents.get(selectedId) ?? null);
    setTree(withoutNode(tree, selectedId));
    setSelectedId(null);
  };

  const reset = () => {
    setTree(start());
    setExpanded([]);
    setActiveId(null);
    setSelectedId(null);
    setLazy('idle');
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={box}>
        <TreeView
          label={c.label}
          nodes={tree}
          expanded={expanded}
          activeId={activeId}
          selectedId={selectedId}
          busyId={lazy === 'loading' ? LAZY : null}
          onExpand={expand}
          onActive={setActiveId}
          onSelect={setSelectedId}
        />
      </div>
      <p role="status" className="text-xsm">
        {c.status[lazy]}
      </p>
      <p className="text-xsm">
        {selectedId ? c.selected(selectedId) + (read.shown ? '' : c.hidden) : c.nothing}
      </p>
      <div className="flex flex-wrap gap-sm">
        <button
          type="button"
          aria-disabled={selectedId ? undefined : true}
          onClick={remove}
          className={controlClass}
        >
          {c.remove}
        </button>
        <button type="button" onClick={() => setExpanded([])} className={controlClass}>
          {c.collapse}
        </button>
        <button type="button" onClick={reset} className={controlClass}>
          {c.reset}
        </button>
      </div>
      <section
        aria-label={c.server}
        className="flex flex-col gap-sm rounded-sm border border-dashed border-stroke-default p-md text-xsm"
      >
        <p className="font-semiBold text-text-default">{c.server}</p>
        <div className="flex flex-wrap gap-sm">
          {(['success', 'empty', 'failure'] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              aria-disabled={lazy === 'loading' ? undefined : true}
              onClick={() => respond(kind)}
              className={controlClass}
            >
              {c.respond[kind]}
            </button>
          ))}
        </div>
      </section>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.focus, <code key="f">{focus}</code>],
          [c.stop, read.stop || c.none],
          [c.open, read.open || c.none],
          [c.leaves, String(read.leaves)],
          [c.rendered, String(read.rendered)],
          [c.lazyRow, c.lazy[lazy]],
        ]}
      />
    </PracticeFrame>
  );
};
