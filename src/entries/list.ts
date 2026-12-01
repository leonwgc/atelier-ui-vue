import ListBase from '../List.vue';
import ListItemBase from '../ListItem.vue';
import ListItemMeta from '../ListItemMeta.vue';
export const ListItem: typeof ListItemBase & { Meta: typeof ListItemMeta } = Object.assign(ListItemBase, {
  Meta: ListItemMeta,
});
export const List: typeof ListBase & { Item: typeof ListItem } = Object.assign(ListBase, { Item: ListItem });
export { ListItemMeta };
export type { ListProps, ListGridConfig, ListPaginationConfig } from '../List.vue';
export type { ListItemMetaProps } from '../ListItemMeta.vue';
export type { ListItemProps } from '../ListItem.vue';
