<script setup>
import { NAV_ITEMS } from '../constants/sections.js'
import { TOOL_NAME } from '../constants/sheet.js'
import NavIcon from './NavIcon.vue'
import StartOver from './StartOver.vue'

defineProps({
  section: { type: String, required: true },
  hasReport: { type: Boolean, default: false },
})
const emit = defineEmits(['go', 'clear'])
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-inner">
      <p class="brand">
        <span class="brand-mark" aria-hidden="true">CC</span>
        <span class="brand-name">{{ TOOL_NAME }}</span>
      </p>

      <nav class="nav" aria-label="Ενότητες">
        <a
          v-for="item in NAV_ITEMS"
          :key="item.key"
          :href="`#${item.key}`"
          class="nav-link"
          :class="{ 'nav-link--active': item.key === section }"
          :aria-current="item.key === section ? 'page' : undefined"
          @click.prevent="emit('go', item.key)"
        >
          <NavIcon :name="item.icon" />
          {{ item.label }}
        </a>
      </nav>

      <div v-if="hasReport" class="sidebar-foot">
        <StartOver @confirm="emit('clear')" />
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  border-right: 1px solid var(--line);
  background: var(--surface);
}

.sidebar-inner {
  display: flex;
  position: sticky;
  top: 0;
  flex-direction: column;
  gap: 24px;
  height: 100dvh;
  padding: 24px 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--accent);
  color: var(--surface);
  font-size: 13px;
  font-weight: 700;
}

.brand-name {
  font-weight: 700;
}

.nav {
  display: grid;
  gap: 2px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-control);
  color: var(--ink-soft);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.nav-link:hover {
  background: var(--well);
  color: var(--ink);
}

.nav-link--active,
.nav-link--active:hover {
  background: var(--accent-soft);
  color: var(--accent);
}

.sidebar-foot {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

@media (max-width: 900px) {
  .sidebar {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .sidebar-inner {
    position: static;
    height: auto;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
    padding: 12px 16px;
  }

  .nav {
    display: flex;
    flex-wrap: wrap;
  }

  .sidebar-foot {
    margin: 0 0 0 auto;
    padding: 0;
    border: 0;
  }
}
</style>
