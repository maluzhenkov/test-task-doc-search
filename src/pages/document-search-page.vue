<template>
  <div class="document-search">
    <aside class="document-search__aside">
      <div>
        <h4 class="caption">Поиск документа</h4>
        <BaseTextField
          v-model.trim="search"
          type="search"
          name="search-document"
          placeholder="Введите ID документа"
          autofocus
        />
      </div>
      <div>
        <div class="document-search__aside-title">
          <h4 class="caption">Результаты</h4>
          <LoadingSpinnerIcon v-if="isLoading" />
        </div>

        <DocumentList :error-message="error" />
      </div>
    </aside>
    <div class="document-search__results">
      <DocumentPreview />
    </div>
  </div>
</template>

<script setup lang="ts">
import { searchDocument } from "@/api";
import LoadingSpinnerIcon from "@/components/base/base-spinner.vue";
import BaseTextField from "@/components/base/base-text-field.vue";
import DocumentList from "@/components/documents/document-list.vue";
import DocumentPreview from "@/components/documents/document-preview.vue";
import { debounce } from "@/functions";
import { useStoreDocument } from "@/store/document.store";
import { ref, watch } from "vue";

const isLoading = ref(false);
const search = ref("");
const error = ref("");

const documentStore = useStoreDocument();

const debounceSearchDocument = debounce(searchDocument, 600);

/**
 * В начале сделал через watchEffect и получал список всех документов,
 * исходя из ТЗ и макета, исходное состояние видится как пустой список,
 * и только при наличии поисковой строки загружаются документы.
 * Я выбрал безопасный вариант когда в теории с api может прилететь список из >1000
 * при пустом или отсутствующем параметре search
 */
watch(
  search,
  async () => {
    if (!search.value) {
      documentStore.updateList([]);
      return;
    }

    try {
      isLoading.value = true;
      const response = await debounceSearchDocument({ search: search.value });
      await documentStore.updateList(response.data);
      error.value = "";
    } catch (err) {
      error.value = "Непредвиденная ошибка сервера. Попробуйте позже";
    } finally {
      isLoading.value = false;
    }
  },
  { immediate: false }
);
</script>

<style scoped lang="scss">
.document-search {
  display: flex;
  width: 100%;
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 0 10px 0 rgb(0 0 0 / 10%);
}

.document-search__aside {
  display: flex;
  flex-direction: column;
  gap: 30px;
  min-width: 282px;
  max-width: 282px;
  padding: 27px 20px;
  border-right: 1px solid #e0e0e0;
}

.document-search__aside-title {
  display: flex;
  gap: 16px;
  justify-content: space-between;
}

.document-search__results {
  width: 100%;
  height: 100%;
  padding: 30px;
  overflow: auto;
}

.document-search__list {
  display: flex;
  flex-direction: column;
  row-gap: 18px;
  padding: 3px 0;
  list-style: none;
}
</style>
