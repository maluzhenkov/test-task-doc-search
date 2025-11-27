<template>
  <span class="loader"></span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const { width = 18, height = 18 } = defineProps<{
  width?: string | number;
  height?: string | number;
}>();

const w = computed(() => typeof width === 'number' ? width + 'px' : width)
const h = computed(() => typeof height === 'number' ? height + 'px' : height)
</script>

<style scoped>
.loader {
  box-sizing: border-box;
  display: inline-block;
  width: v-bind(w);
  height: v-bind(h);
  border: 2px solid currentcolor;
  border-bottom-color: transparent;
  border-radius: 50%;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
