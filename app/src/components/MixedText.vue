<script setup>
defineProps({
  parts: { type: [String, Array], required: true },
})
</script>

<template>
  <template v-if="typeof parts === 'string'">{{ parts }}</template>
  <template v-for="(part, index) in parts" v-else :key="index">
    <template v-if="typeof part === 'string'">{{ part }}</template>
    <span v-else lang="en">{{ part.en }}</span>
  </template>
</template>
