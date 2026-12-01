import type { MenuItem } from '../Menu.vue';
export function containsKey(item: MenuItem, key: string | undefined): boolean {
  if (!key) return false;
  return (item.children ?? []).some((child) => child.key === key || containsKey(child, key));
}

export function visibleMenuItems(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'),
  ).filter(
    (el) =>
      !el.closest('.at-menu__inline-panel[aria-hidden="true"]') &&
      window.getComputedStyle(el).visibility !== 'hidden' &&
      el.offsetParent !== null,
  );
}
export function focusSibling(root: HTMLElement, current: HTMLElement, dir: 1 | -1 | 'first' | 'last') {
  const items = visibleMenuItems(root),
    n = items.length;
  if (n)
    items[dir === 'first' ? 0 : dir === 'last' ? n - 1 : (items.indexOf(current) + dir + n) % n]?.focus();
}
