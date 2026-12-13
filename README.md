# v-show-important

[![npm version](https://img.shields.io/npm/v/v-show-important.svg)](https://www.npmjs.com/package/v-show-important)
[![license](https://img.shields.io/npm/l/v-show-important.svg)](./LICENSE)

A simple Vue 3 directive that works like `v-show`, but forces the `display` property with `!important`.

---

## 📦 Installation

```bash
npm install v-show-important
# or
yarn add v-show-important
# or
pnpm add v-show-important
```

---

## 🚀 Usage

### 1. Register globally

In your main entry file (e.g., `main.ts` or `main.js`):

```ts
import { createApp } from "vue";
import App from "./App.vue";
import vShowImportant from "v-show-important";

const app = createApp(App);
app.use(vShowImportant);
app.mount("#app");
```

Now you can use the directive anywhere in your templates:

```vue
<template>
  <div v-show-important="isVisible">
    This element will use `display: none !important` when hidden.
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const isVisible = ref(true);
</script>
```

---

### 2. Use locally (optional)

If you prefer to use the directive only in a specific component, just import it. In `<script setup>`, any variable starting with `v` is available as a directive in the template:

```vue
<template>
  <div v-show-important="isVisible">Hello world</div>
</template>

<script setup lang="ts">
import { vShowImportant } from "v-show-important";
import { ref } from "vue";

const isVisible = ref(false);
</script>
```

With the Options API, register it in `directives`:

```ts
import { vShowImportant } from "v-show-important";

export default {
  directives: { showImportant: vShowImportant },
};
```

---

## 🧩 Description

The directive behaves like Vue’s built-in `v-show`, but uses `!important` to make sure styles from other sources (like utility frameworks or CSS overrides) don’t hide your element unintentionally.

Under the hood, it sets:

```css
display: none !important;
```

or restores the element's original `display` value when visible.

---

## 🔍 Example: `v-show` vs `v-show-important`

Utility classes like Tailwind's `!flex` use `!important`, so the regular `v-show` (which sets `display: none` without `!important`) can't hide the element:

```vue
<template>
  <button @click="open = !open">Toggle</button>

  <!-- ❌ Stays visible: `!flex` wins over v-show's inline `display: none` -->
  <nav v-show="open" class="!flex gap-4">...</nav>

  <!-- ✅ Hides correctly: `display: none !important` inline beats the class -->
  <nav v-show-important="open" class="!flex gap-4">...</nav>
</template>

<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
</script>
```

---

## ✨ Transitions

Just like `v-show`, the directive works with Vue's `<Transition>` component:

```vue
<template>
  <Transition name="fade">
    <div v-show-important="isVisible">I fade in and out</div>
  </Transition>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```

---

## ⚙️ TypeScript Support

The package includes full TypeScript declarations out of the box.  
You can safely import and use it in any TypeScript Vue 3 project.


## 💡 Notes

- Works only with **Vue 3**.
- Supports `<Transition>` enter/leave animations, same as `v-show`.
- Elements initially hidden by CSS (`display: none`) become visible when the value turns `true`.
- Perfect for use with Tailwind CSS or other frameworks that often override display properties.
- When visible, the element's original `display` is restored **with** `!important`, so it overrides responsive classes like `md:hidden`. Avoid combining it with classes that change `display`.

---

## Collaborate
Feel free to open issues or pull requests on the [repository](https://github.com/ajomuch92/v-show-important).

**Made with ❤️ for Vue developers**
