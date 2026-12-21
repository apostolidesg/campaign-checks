<script setup>
import { RouterLink } from 'vue-router'
import MixedText from './MixedText.vue'

defineProps({
  title: { type: String, required: true },
  description: { type: [String, Array], required: true },
  startLabel: { type: String, required: true },
  startTo: { type: String, required: true },
  note: { type: [String, Array], required: true },
})
</script>

<template>
  <div class="hero">
    <h1 class="hero-title">{{ title }}</h1>
    <p class="hero-description"><MixedText :parts="description" /></p>
    <RouterLink :to="startTo" class="hero-start">
      {{ startLabel }}
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
    </RouterLink>
    <p class="hero-note"><MixedText :parts="note" /></p>
    <slot />
  </div>
</template>
<style scoped>
.hero {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.hero-title {
  font-size: clamp(40px, 4.6vw, 68px);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.hero-description {
  max-width: 35rem;
  margin-top: 24px;
  color: var(--ink-soft);
  font-size: clamp(19px, 1.4vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}

.hero-start {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 60px;
  margin-top: 32px;
  padding: 0 28px 0 34px;
  border-radius: 999px;
  background: var(--accent);
  color: var(--surface);
  font-size: 20px;
  font-weight: 800;
  text-decoration: none;
  transition: background-color 160ms ease, transform 160ms ease;
}

.hero-start svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 260ms var(--ease-out);
}

.hero-start:hover {
  background: var(--accent-hover);
}

.hero-start:hover svg {
  transform: translateX(5px);
}

.hero-start:active {
  transform: translateY(1px);
}

.hero-start:focus-visible {
  border-radius: 999px;
  outline-offset: 4px;
}

.hero-note {
  max-width: 35rem;
  margin-top: 18px;
  color: var(--ink-soft);
  line-height: 1.5;
}
</style>
