import type { TreeNode, TreeMove } from '../Tree.vue';
export const isLeaf = (node: TreeNode) => node.isLeaf ?? !node.children?.length;
export function walk(
  nodes: TreeNode[],
  visit: (node: TreeNode, parent: TreeNode | null) => void,
  parent: TreeNode | null = null,
) {
  nodes.forEach((node) => {
    visit(node, parent);
    if (node.children) walk(node.children, visit, node);
  });
}
export function descendants(node: TreeNode): TreeNode[] {
  return (node.children ?? []).flatMap((child) => [child, ...descendants(child)]);
}

// Move by key so external treeData stays immutable and selection/expansion keep their identities.
export function moveNode(
  nodes: TreeNode[],
  source: TreeNode,
  target: TreeNode,
  position: TreeMove['position'],
): TreeNode[] {
  return nodes.flatMap((node) => {
    if (node === source) return [];
    const updated = node.children
      ? { ...node, children: moveNode(node.children, source, target, position) }
      : node;
    if (node !== target) return [updated];
    if (position === 'inside') return [{ ...updated, children: [...(updated.children ?? []), source] }];
    return position === 'before' ? [source, updated] : [updated, source];
  });
}

/** Cascade a raw key set down to descendants and up to parents, returning fully and partially checked keys. */
export function conduct(nodes: TreeNode[], raw: Set<string>) {
  const checked = new Set<string>();
  const half = new Set<string>();
  const visit = (node: TreeNode, inherited: boolean): { all: boolean; some: boolean } => {
    const own = inherited || raw.has(node.key);
    const children = (node.children ?? []).filter((child) => !child.disabled && !child.disableCheckbox);
    if (!children.length) {
      if (own && !node.disabled && !node.disableCheckbox) checked.add(node.key);
      return { all: own, some: own };
    }
    const results = children.map((child) => visit(child, own));
    const all = results.every((result) => result.all);
    const some = results.some((result) => result.some);
    if (all) checked.add(node.key);
    else if (some) half.add(node.key);
    return { all, some };
  };
  nodes.forEach((node) => visit(node, false));
  return { checked, half };
}

export interface TreeRow {
  node: TreeNode;
  level: number;
  isLast: boolean;
  ancestorsLast: boolean[];
  pos?: number;
  size?: number;
}

export interface TreeActions {
  expand: (node: TreeNode) => void;
  select: (node: TreeNode, event: MouseEvent | KeyboardEvent) => void;
  check: (node: TreeNode) => void;
  start: (event: DragEvent, node: TreeNode) => void;
  end: () => void;
  drag: (event: DragEvent, node: TreeNode, commit: boolean) => void;
}
