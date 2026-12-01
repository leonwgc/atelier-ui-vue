import { computed, shallowRef, type ShallowRef, type WritableComputedRef } from 'vue';

export function useDataState<T>(
  read: () => T | undefined,
  initial: T,
  update: (value: T) => void,
): WritableComputedRef<T> {
  const inner = shallowRef(initial) as ShallowRef<T>;
  return computed<T>({
    get: () => (read() === undefined ? inner.value : (read() as T)),
    set: (value: T) => {
      if (read() === undefined) inner.value = value;
      update(value);
    },
  });
}

let id = 0;
export function dataId(prefix: string) {
  return 'at-' + prefix + '-' + ++id;
}
export function length(value: number | string) {
  return typeof value === 'number' ? value + 'px' : value;
}
