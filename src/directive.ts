import type { Directive } from "vue";

const originalDisplayMap = new WeakMap<HTMLElement, string>();

function setDisplay(el: HTMLElement, value: boolean) {
  if (value) {
    const originalDisplay = originalDisplayMap.get(el);
    el.style.setProperty("display", originalDisplay ?? "", "important");
  } else {
    if (!originalDisplayMap.has(el)) {
      const currentDisplay = el.style.display || getComputedStyle(el).display;
      originalDisplayMap.set(el, currentDisplay === "none" ? "" : currentDisplay);
    }
    el.style.setProperty("display", "none", "important");
  }
}

export const vShowImportant: Directive<HTMLElement, boolean> = {
  beforeMount(el, { value }, { transition }) {
    if (transition && value) transition.beforeEnter(el);
    else setDisplay(el, value);
  },
  mounted(el, { value }, { transition }) {
    if (transition && value) transition.enter(el);
  },
  updated(el, { value, oldValue }, { transition }) {
    if (!value === !oldValue) return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el);
        setDisplay(el, true);
        transition.enter(el);
      } else {
        transition.leave(el, () => setDisplay(el, false));
      }
    } else {
      setDisplay(el, value);
    }
  },
  beforeUnmount(el, { value }) {
    setDisplay(el, value);
  },
  unmounted(el) {
    originalDisplayMap.delete(el);
  },
};