<template>
  <div v-if="document" class="document-preview">
    <img
      :src="document.image"
      alt="document-image"
      class="document-preview__image"
    />
    <div class="document-preview__content">
      <h4 class="caption">{{ document.name }}</h4>
      <div class="document-preview__actions">
        <BaseButton
          variant="info"
          @click="onDownload(document.name, document.description)"
        >
          Скачать
        </BaseButton>
        <BaseButton
          :disabled="document.canRemove"
          variant="danger"
          @click="documentStore.remove(document.id)"
        >
          Удалить
        </BaseButton>
      </div>
      <h4 class="caption">Описание:</h4>
      <p class="text-secondary">{{ document.description }}</p>
    </div>
  </div>
  <div v-else class="document-preview__empty">
    <p class="text-secondary">
      Выберите документ, чтобы посмотреть его содержимое
    </p>
  </div>
</template>

<script setup lang="ts">
import BaseButton from "@/components/base/base-button.vue";
import { downloadTextFile } from "@/functions";
import { useStoreDocument } from "@/store/document.store";
import { storeToRefs } from "pinia";

const documentStore = useStoreDocument();

const { current: document } = storeToRefs(documentStore);

async function onDownload(name: string, content: string) {
  await downloadTextFile(`${name}.txt`, `${name}\n\n${content}`);
}
</script>

<style scoped lang="scss">
@use "@/assets/scss/variables.scss" as *;

.document-preview {
  display: grid;
  grid-template-columns: minmax(300px, 600px) minmax(46.7%, 1fr);
  gap: 47px 60px;

  @media (max-width: $breakpoint-laptop-small) {
    grid-template-columns: 1fr;
  }
}

.document-preview__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 17px;
  margin-bottom: 47px;
}

.document-preview__image {
  width: 100%;
  max-width: 600px;
  object-fit: contain;
  border: 1px solid #e0e0e0;
}

.document-preview__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
