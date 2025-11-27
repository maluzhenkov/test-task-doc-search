<template>
  <div v-if="errorMessage" class="text-danger">{{ errorMessage }}</div>

  <ul v-else-if="documentStore.list.length" class="document-search__list">
    <li
      v-for="document in documentStore.list"
      :key="document.id"
      class="document-search__item"
    >
      <DocumentButton
        :image="document.image"
        :label="document.name"
        :file-size="document.fileSize"
        :is-active="document.id === documentStore.current?.id"
        @click="documentStore.select(document)"
      />
    </li>
  </ul>

  <div v-else>Ничего не найдено</div>
</template>

<script setup lang="ts">
import DocumentButton from "@/components/documents/document-button.vue";
import { useStoreDocument } from "@/store/document.store";

const documentStore = useStoreDocument();

defineProps<{
  errorMessage: string;
}>();
</script>

<style scoped></style>
