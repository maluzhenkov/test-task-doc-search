<template>
  <button
    type="button"
    class="document-search__button"
    :class="{ 'document-search__button--is-active dark': isActive }"
  >
    <img
      :src="image"
      alt="document-image"
      class="document-search__item-image"
    />
    <div class="document-search__item-info">
      <div class="text-base text-truncate" :title="label">{{ label }}</div>
      <div class="text-secondary">{{ formatFileSize(fileSize) }}</div>
    </div>
  </button>
</template>

<script setup lang="ts">
import { formatFileSize } from "@/functions";

defineProps<{
  image: string;
  label: string;
  fileSize: number;
  isActive?: boolean;
}>();
</script>

<style scoped lang="scss">
.document-search__item-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  align-items: baseline;
  padding: 15px;
  overflow: hidden;
  text-align: left;
  transition: background-color 0.25s ease;
}

.document-search__button--is-active {
  .document-search__item-info {
    background-color: var(--color-accent);
  }

  &:hover {
    .document-search__item-info {
      background-color: color-mix(
        in srgb,
        var(--color-accent) 80%,
        black
      ) !important;
    }
  }
}

.document-search__button {
  display: flex;
  align-items: center;
  width: 100%;
  height: 70px;
  padding: 0;
  overflow: hidden;
  font-size: 14px;
  cursor: pointer;
  background-color: #fff;
  border: none;
  border-radius: 10px;
  box-shadow: 0 0 10px 0 rgb(0 0 0 / 10%);
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: none;

    .document-search__item-info {
      background-color: color-mix(in srgb, var(--color-gray) 50%, transparent);
    }
  }
}

.document-search__item-image {
  height: 100%;
  aspect-ratio: 1;
  font-size: x-small;
  object-fit: cover;
  border-right: 1px solid #e0e0e0;
}
</style>
