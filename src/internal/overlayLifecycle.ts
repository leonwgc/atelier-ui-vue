import { computed, onMounted, ref, watch, type Ref } from 'vue';

let nextOverlayId = 0;
export const overlayId = () => 'at-overlay-' + ++nextOverlayId;
export function useClient() {
  const mounted = ref(false);
  onMounted(() => {
    mounted.value = true;
  });
  return mounted;
}
export function useOpenState(
  read: () => boolean | undefined,
  initial: boolean,
  emit: (value: boolean) => void,
) {
  const local = ref(initial);
  return computed({
    get: () => read() ?? local.value,
    set: (next: boolean) => {
      if (next === (read() ?? local.value)) return;
      if (read() === undefined) local.value = next;
      emit(next);
    },
  });
}
const layers: HTMLElement[] = [];
export function trackLayer(element: HTMLElement) {
  layers.push(element);
  return () => {
    const index = layers.indexOf(element);
    if (index >= 0) layers.splice(index, 1);
  };
}
export function isTopLayer(element: HTMLElement) {
  return layers.at(-1) === element;
}
const dialogs: HTMLElement[] = [];
let bodyOverflow = '';
export function useDialog(panel: Ref<HTMLElement | null>, escape: () => boolean, close: () => void) {
  watch(
    panel,
    (el, _, cleanup) => {
      if (!el) return;
      const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (!dialogs.length) bodyOverflow = document.body.style.overflow;
      dialogs.push(el);
      const untrack = trackLayer(el);
      document.body.style.overflow = 'hidden';
      el.focus();
      function onKeyDown(event: KeyboardEvent) {
        if (!el || dialogs.at(-1) !== el) return;
        if (event.key === 'Escape' && escape() && isTopLayer(el)) {
          event.preventDefault();
          close();
          return;
        }
        if (event.key !== 'Tab') return;
        const controls = Array.from(
          el.querySelectorAll<HTMLElement>('a[href],button,input,textarea,select,[tabindex]'),
        ).filter(
          (child) =>
            child.tabIndex >= 0 &&
            !child.matches(':disabled') &&
            !child.closest('[hidden],[inert]') &&
            child.getClientRects().length &&
            getComputedStyle(child).visibility === 'visible',
        );
        const first = controls[0];
        const last = controls.at(-1);
        if (!first) {
          event.preventDefault();
          el.focus();
          return;
        }
        const active = document.activeElement;
        if (event.shiftKey && (active === el || active === first || !el.contains(active))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (active === last || !el.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
      document.addEventListener('keydown', onKeyDown);
      cleanup(() => {
        untrack();
        const wasTop = dialogs.at(-1) === el;
        dialogs.splice(dialogs.indexOf(el), 1);
        document.removeEventListener('keydown', onKeyDown);
        if (!dialogs.length) document.body.style.overflow = bodyOverflow;
        if (wasTop && opener?.isConnected) opener.focus({ preventScroll: true });
      });
    },
    { flush: 'post' },
  );
}
export function observePosition(anchors: (HTMLElement | null)[], update: () => void) {
  update();
  window.addEventListener('scroll', update, true);
  window.addEventListener('resize', update);
  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
  anchors.forEach((el) => {
    if (el) observer?.observe(el);
  });
  return () => {
    window.removeEventListener('scroll', update, true);
    window.removeEventListener('resize', update);
    observer?.disconnect();
  };
}
