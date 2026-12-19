'use client';

import { useId } from 'react';

import { cx } from '@berrypjh/react-ui';

import { parentMap, type TreeNode, visibleNodes } from '../hierarchy';

/**
 * roving tabindex 방식의 tree. DOM 포커스가 실제로 treeitem에 있고 Tab은 나무에 한 번만 멈춘다.
 * 오른쪽은 접힌 가지를 펼치고 펼친 가지에서는 첫 자식으로, 왼쪽은 펼친 가지를 접고 그 밖에는 부모로 간다.
 * 위아래 · Home · End는 보이는 가지 순서로 움직이며 펼치거나 접지 않는다. 끝 가지에는 aria-expanded가 없다.
 * 선택은 초점을 따라가지 않고 끝 가지에서 Enter · Space · 누르기로만 바뀐다.
 */
export const TreeView = ({
  label,
  nodes,
  expanded,
  activeId,
  selectedId,
  busyId,
  onExpand,
  onActive,
  onSelect,
}: {
  label: string;
  nodes: TreeNode[];
  expanded: string[];
  activeId: string | null;
  selectedId: string | null;
  busyId: string | null;
  onExpand: (id: string, open: boolean) => void;
  onActive: (id: string) => void;
  onSelect: (id: string) => void;
}) => {
  const baseId = useId();
  const visible = visibleNodes(nodes, expanded);
  const parents = parentMap(nodes);
  const shown = (id: string | null) => visible.some((item) => item.node.id === id);

  /** Tab이 멈출 가지. 활성 가지가 접혀서 가려졌으면 보이는 가장 가까운 조상으로 옮긴다. */
  let stopId = activeId;
  while (stopId && !shown(stopId)) stopId = parents.get(stopId) ?? null;
  stopId ??= visible[0]?.node.id ?? null;

  const focusNode = (id: string | null | undefined) => {
    if (id) document.getElementById(`${baseId}-${id}`)?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing) return;
    const index = visible.findIndex((item) => item.node.id === stopId);
    if (index < 0) return;
    const { node, parentId } = visible[index];
    const open = expanded.includes(node.id);
    const { key } = event;
    if (key === 'ArrowDown') focusNode(visible[index + 1]?.node.id);
    else if (key === 'ArrowUp') focusNode(visible[index - 1]?.node.id);
    else if (key === 'Home') focusNode(visible[0].node.id);
    else if (key === 'End') focusNode(visible.at(-1)?.node.id);
    else if (key === 'ArrowRight') {
      if (node.children && !open) onExpand(node.id, true);
      else if (node.children) focusNode(node.children[0]?.id);
    } else if (key === 'ArrowLeft') {
      if (node.children && open) onExpand(node.id, false);
      else focusNode(parentId);
    } else if (key === 'Enter' || key === ' ') {
      if (node.children) {
        if (key === 'Enter') onExpand(node.id, !open);
      } else if (node.selectable) onSelect(node.id);
    } else return;
    event.preventDefault();
  };

  const branch = (items: TreeNode[]) =>
    items.map((node) => {
      const open = expanded.includes(node.id);
      return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- 키보드는 tree가 처리한다
        <li
          key={node.id}
          id={`${baseId}-${node.id}`}
          role="treeitem"
          aria-expanded={node.children ? open : undefined}
          aria-selected={node.selectable ? node.id === selectedId : undefined}
          aria-busy={node.id === busyId ? true : undefined}
          tabIndex={node.id === stopId ? 0 : -1}
          onFocus={(event) => {
            event.stopPropagation();
            onActive(node.id);
          }}
          onClick={(event) => {
            event.stopPropagation();
            focusNode(node.id);
            if (node.children) onExpand(node.id, !open);
            else if (node.selectable) onSelect(node.id);
          }}
          className="cursor-pointer rounded-xs"
        >
          <span
            className={cx(
              'inline-flex items-center gap-xs rounded-xs px-sm py-xs',
              node.id === selectedId && 'bg-[var(--ds-background-selected)] font-semiBold',
            )}
          >
            <span aria-hidden="true" className="inline-block w-4 text-center">
              {node.children ? (open ? '▾' : '▸') : node.id === selectedId ? '✓' : ''}
            </span>
            {node.label}
          </span>
          {node.children && open && node.children.length > 0 && (
            <ul role="group" className="ml-lg flex flex-col gap-xs">
              {branch(node.children)}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul
      role="tree"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="flex flex-col gap-xs rounded-sm border border-stroke-light p-sm text-xsm"
    >
      {branch(nodes)}
    </ul>
  );
};
