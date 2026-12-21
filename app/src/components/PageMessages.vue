<script setup>
defineProps({
  rejection: { type: String, default: '' },
  loaded: { type: String, default: '' },
})
const emit = defineEmits(['dismiss'])
</script>

<template>
  <div v-if="rejection || loaded" class="page-messages">
    <p v-if="rejection" class="message message--wrong" role="alert">{{ rejection }}</p>
    <div v-else class="message message--done" role="status">
      <p>{{ loaded }}</p>
      <button type="button" class="message-close" aria-label="Κλείσε το μήνυμα" @click="emit('dismiss')">×</button>
    </div>
  </div>
</template>

<style scoped>
.page-messages {
  max-width: 1120px;
  margin-bottom: 20px;
}

.message {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-control);
  font-size: 15px;
}

.message--wrong {
  border: 1px solid var(--wrong);
  background: var(--wrong-soft);
  color: var(--wrong);
  font-weight: 500;
}

.message--done {
  background: var(--accent-soft);
  color: var(--accent);
}

.message-close {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border: 0;
  border-radius: var(--radius-control);
  background: transparent;
  color: inherit;
  font-size: 20px;
  cursor: pointer;
}

.message-close:hover {
  background: rgb(255 255 255 / 0.6);
}
</style>
