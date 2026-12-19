import type { Locale } from '@it-tech-blog/preferences';

import { type Session, sessions } from '../shared/sessions';

/** 지역 → 행사장 → 회차의 가지. children이 없으면 끝 가지다. 고를 수 있는 것은 회차(selectable)뿐이다. */
export type TreeNode = { id: string; label: string; children?: TreeNode[]; selectable?: true };

/** 보이는 가지 한 줄. 접힌 가지의 자손은 들어 있지 않다. */
export type VisibleNode = { node: TreeNode; parentId: string | null };

const groupBy = (items: Session[], pick: (session: Session) => string) =>
  [...new Set(items.map(pick))].map((name) => items.filter((item) => pick(item) === name));

/** 회차 자료를 지역 · 행사장 · 회차 세 층으로 묶는다. ID는 언어와 상관없이 같다. */
export const buildTree = (locale: Locale): TreeNode[] =>
  groupBy(sessions(locale), (session) => session.region).map((inRegion, r) => ({
    id: `region-${r + 1}`,
    label: inRegion[0].region,
    children: groupBy(inRegion, (session) => session.venue).map((inVenue, v) => ({
      id: `venue-${r + 1}-${v + 1}`,
      label: inVenue[0].venue,
      children: inVenue.map((session) => ({
        id: session.id,
        label: `${session.id} · ${session.date}`,
        selectable: true as const,
      })),
    })),
  }));

/** 펼친 가지만 따라 내려가며 화면에 보이는 순서대로 편다. */
export const visibleNodes = (
  nodes: TreeNode[],
  expanded: string[],
  parentId: string | null = null,
): VisibleNode[] =>
  nodes.flatMap((node) => [
    { node, parentId },
    ...(node.children && expanded.includes(node.id)
      ? visibleNodes(node.children, expanded, node.id)
      : []),
  ]);

/** 모든 가지의 부모를 찾는다. 접혀서 보이지 않는 가지도 들어 있다. */
export const parentMap = (
  nodes: TreeNode[],
  parentId: string | null = null,
): Map<string, string | null> =>
  new Map(
    nodes.flatMap((node) => [
      [node.id, parentId] as [string, string | null],
      ...parentMap(node.children ?? [], node.id),
    ]),
  );

/** 그 가지를 지운 나무를 돌려준다. */
export const withoutNode = (nodes: TreeNode[], id: string): TreeNode[] =>
  nodes
    .filter((node) => node.id !== id)
    .map((node) => (node.children ? { ...node, children: withoutNode(node.children, id) } : node));

/** 그 가지의 자식을 바꾼 나무를 돌려준다. children이 없으면 끝 가지가 된다. */
export const withChildren = (
  nodes: TreeNode[],
  id: string,
  children: TreeNode[] | undefined,
): TreeNode[] =>
  nodes.map((node) =>
    node.id === id
      ? { ...node, children }
      : node.children
        ? { ...node, children: withChildren(node.children, id, children) }
        : node,
  );
