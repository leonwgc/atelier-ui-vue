import { Button, Checkbox, InputPassword, Typography } from 'atelier-ui-vue';
import { Select, type SelectOption } from 'atelier-ui-vue/select';
import { createLocale, enUS } from 'atelier-ui-vue/locale';
import type { TableProps } from 'atelier-ui-vue/table';

type Props<T extends abstract new (...args: never[]) => { $props: unknown }> = InstanceType<T>['$props'];
const button: Props<typeof Button> = { variant: 'primary' };
const password: Props<typeof InputPassword> = { label: 'Password', clearable: true, size: 'sm' };
const title: Props<typeof Typography.Title> = { level: 3 };
const choice: SelectOption = { value: 'red', label: 'Red' };
const group: Props<typeof Checkbox.Group> = { options: [choice], modelValue: ['red'] };
const table: TableProps<{ name: string }> = {
  columns: [{ key: 'name', title: 'Name', sorter: (a, b) => a.name.localeCompare(b.name) }],
  dataSource: [{ name: 'Ada' }],
  rowKey: (row) => row.name,
};

declare const select: InstanceType<typeof Select>;
select.$emit('change', 'red', choice);
type Popup = Parameters<NonNullable<typeof select.$slots.popup>>[0];
function wrapMenu({ menu, menuProps }: Popup) {
  const props: Props<typeof menu> = menuProps;
  menuProps.onSelect(choice);
  return props;
}

// @ts-expect-error Button variants must stay constrained across the package boundary.
const badButton: Props<typeof Button> = { variant: 'unavailable' };
// @ts-expect-error Nested components preserve their prop types.
const badTitle: Props<typeof Typography.Title> = { level: 8 };
// @ts-expect-error Selection events preserve the model type.
select.$emit('change', 2, choice);
declare const popup: Popup;
// @ts-expect-error Scope members preserve the original menu option type.
popup.menuProps.onSelect({ value: 3 });

void [button, password, title, group, table, wrapMenu, badButton, badTitle, createLocale('en', {}, enUS)];
