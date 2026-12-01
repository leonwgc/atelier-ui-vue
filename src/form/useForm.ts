import { computed, inject, markRaw, shallowRef, watch as watchControl, type InjectionKey } from 'vue';
import { useLocale } from '../locale';
import { FormControl } from './control';
import type { Control, FieldValues, FormControlInstance, RegisterOptions, UseFormOptions } from './types';

export const formKey: InjectionKey<Control> = Symbol('atelier-form');

function observe<T extends FieldValues>(source: () => FormControlInstance<T>) {
  const state = shallowRef(source().getSnapshot());
  watchControl(
    source,
    (instance, _, clean) => {
      state.value = instance.getSnapshot();
      clean(
        instance.subscribe(() => {
          state.value = instance.getSnapshot();
        }),
      );
    },
    { immediate: true, flush: 'sync' },
  );
  return state;
}

function bindForm<T extends FieldValues>(control: Control<T>) {
  const state = observe(() => control._control);
  function read(name?: string) {
    // Every value change publishes a new snapshot, including updates with identical validation state.
    void state.value;
    return name === undefined ? control._control.getValues() : control._control.getValue(name);
  }
  function register(name: string, rules?: RegisterOptions<T>) {
    const { onChange, onBlur, ref } = control._control.register(name, rules);
    const value = read(name);
    return {
      name,
      ref,
      onBlur,
      value: typeof value === 'boolean' ? undefined : (value ?? ''),
      checked: typeof value === 'boolean' ? value : undefined,
      onInput(event: Event) {
        const node = event.target;
        if (
          node instanceof HTMLTextAreaElement ||
          (node instanceof HTMLInputElement && !['checkbox', 'radio', 'file'].includes(node.type))
        )
          onChange(event);
      },
      onChange(event: Event) {
        const node = event.target;
        if (
          node instanceof HTMLSelectElement ||
          (node instanceof HTMLInputElement && ['checkbox', 'radio', 'file'].includes(node.type))
        )
          onChange(event);
      },
    };
  }
  return {
    register,
    control,
    watch: read,
    get formState() {
      return state.value;
    },
    get unregister() {
      return control._control.unregister;
    },
    get handleSubmit() {
      return control._control.handleSubmit;
    },
    get getValues() {
      return control._control.getValues;
    },
    get reset() {
      return control._control.reset;
    },
    trigger: (name?: string) => control._control.validate(name ? [name] : undefined),
    setValue: (name: string, value: unknown, options?: { shouldValidate?: boolean }) =>
      control._control.setValue(name, value, options?.shouldValidate),
  };
}

export type UseFormReturn<T extends FieldValues = FieldValues> = ReturnType<typeof bindForm<T>>;

export function useForm<T extends FieldValues = FieldValues>(
  options: UseFormOptions<T> = {},
): UseFormReturn<T> {
  const { t } = useLocale();
  return bindForm({ _control: markRaw(new FormControl(options, t)) });
}

export function useFormContext<T extends FieldValues = FieldValues>(): UseFormReturn<T> {
  const control = inject(formKey);
  if (!control) throw new Error('useFormContext requires a FormProvider ancestor');
  return bindForm(control as unknown as Control<T>);
}

export function useWatch<T extends FieldValues = FieldValues>({
  control,
  name,
}: {
  control: Control<T>;
  name: string;
}) {
  const state = observe(() => control._control);
  return computed(() => {
    void state.value;
    return control._control.getValue(name);
  });
}

let sequence = 0;
const nextId = () => 'at-field-' + ++sequence;

export function useFieldArray<T extends FieldValues = FieldValues, Item extends FieldValues = FieldValues>({
  control,
  name,
}: {
  control: Control<T>;
  name: string;
}) {
  const watched = useWatch({ control, name });
  const items = computed(() => (Array.isArray(watched.value) ? watched.value : []) as Item[]);
  const ids: string[] = [];
  const fields = computed(() => {
    ids.length = Math.min(ids.length, items.value.length);
    return items.value.map((item, index) => ({ ...item, id: ids[index] ?? (ids[index] = nextId()) }));
  });
  function replace(next: Item[]) {
    control._control.setValue(name, next);
  }
  function insert(index: number, value: Item) {
    void fields.value;
    const next = [...items.value];
    ids.splice(index, 0, nextId());
    next.splice(index, 0, value);
    replace(next);
  }
  function remove(index?: number) {
    void fields.value;
    if (index === undefined) {
      ids.length = 0;
      replace([]);
      return;
    }
    const next = [...items.value];
    next.splice(index, 1);
    ids.splice(index, 1);
    replace(next);
  }
  function reorder(from: number, to: number, swap: boolean) {
    void fields.value;
    const next = [...items.value];
    if (from < 0 || from >= next.length || to < 0 || to >= next.length) return;
    if (swap) {
      [next[from], next[to]] = [next[to], next[from]];
      [ids[from], ids[to]] = [ids[to], ids[from]];
    } else {
      next.splice(to, 0, next.splice(from, 1)[0]);
      ids.splice(to, 0, ids.splice(from, 1)[0]);
    }
    replace(next);
  }
  return {
    fields,
    append: (value: Item) => insert(items.value.length, value),
    prepend: (value: Item) => insert(0, value),
    insert,
    remove,
    swap: (from: number, to: number) => reorder(from, to, true),
    move: (from: number, to: number) => reorder(from, to, false),
    update: (index: number, value: Item) =>
      replace(items.value.map((item, i) => (i === index ? value : item))),
    replace,
  };
}
