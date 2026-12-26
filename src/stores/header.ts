import { defineStore } from "pinia";
import { ref } from "vue";
import type { Ref } from "vue";

export const useHeaderStore = defineStore("header", () => {
  const checkboxState: Ref<boolean | undefined> = ref();

  const activeItemId: Ref<number | null> = ref(null);

  return { checkboxState, activeItemId };
});
