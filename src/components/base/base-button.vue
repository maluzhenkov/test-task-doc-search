<template>
  <button class="base-button" :class="theme">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  variant?: "info" | "danger";
}>();

const theme = computed(() => {
  return {
    "base-button--info": props.variant === "info",
    "base-button--danger": props.variant === "danger",
  };
});
</script>

<style scoped lang="scss">
.base-button {
  padding: 7px 28px;
  font-size: 14px;
  line-height: 100%;
  cursor: pointer;
  background-color: transparent;
  border: 1px solid #000;
  border-radius: 8px;

  &:hover {
    background-color: color-mix(in srgb, var(--color-gray) 10%, transparent);
  }

  &:disabled {
    color: var(--color-secondary);
    cursor: not-allowed;
    border-color: var(--color-secondary);
    opacity: 0.6;
  }
}

.base-button--info:not(:disabled) {
  color: var(--color-info);
  border-color: var(--color-info);

  &:hover {
    background-color: color-mix(in srgb, var(--color-info) 10%, transparent);
  }
}

.base-button--danger:not(:disabled) {
  color: var(--color-danger);
  border-color: var(--color-danger);

  &:hover {
    background-color: color-mix(in srgb, var(--color-danger) 10%, transparent);
  }
}
</style>
