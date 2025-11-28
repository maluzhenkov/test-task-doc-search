import { searchDocument } from "@/api";
import { debounce } from "@/functions";
import { useStoreDocument } from "@/store/document.store";
import { ref, watch } from "vue";

export const useDocuments = () => {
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

  return {
    isLoading,
    search,
    error,
  };
};
