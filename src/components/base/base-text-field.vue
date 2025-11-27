<template>
  <input v-model="modelValue" class="base-text-field"/>
</template>

<script setup lang="ts">
const modelValue = defineModel({ required: true });
</script>

<style scoped lang="scss">
.base-text-field {
  width: 100%;
  padding: 16px 24px;
  font-size: 14px;
  border: 1.5px solid var(--color-gray-200);
  border-radius: 8px;
}
</style>
