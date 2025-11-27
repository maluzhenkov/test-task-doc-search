import type { IRawDocumentItem } from "@/types/document.types";
import { defineStore } from "pinia";
import { computed, ref } from "vue";
import documentImagePlaceholder from "@/assets/img-placeholder.png";
import { calculateFileSize, preloadImage } from "@/functions";

type DocumentItem = IRawDocumentItem & {
  image: string;
  canRemove: boolean;
  fileSize: number;
};

export const useStoreDocument = defineStore("document", () => {
  const current = ref<DocumentItem | null>(null);
  const list = ref<DocumentItem[]>([]);

  function select(document: DocumentItem) {
    current.value = document;
  }

  async function updateList(data: IRawDocumentItem[]) {
    const items: DocumentItem[] = [];

    for (const item of data) {
      const { status, src } = await preloadImage(
        item.image,
        documentImagePlaceholder
      );
      items.push({
        ...item,
        image: src,
        canRemove: !status,
        fileSize: calculateFileSize(item.description),
      });
    }

    list.value = items;
  }

  function remove(id: number) {
    list.value = list.value.filter((item) => item.id !== id);
    current.value = null;
  }

  return {
    current,
    list: computed(() => list.value),
    select,
    updateList,
    remove,
  };
});
