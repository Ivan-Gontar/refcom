import { defineStore } from "pinia";
import { ref } from "vue";
import type { Ref } from "vue";

export const useSliderStore = defineStore("slider", () => {
  const currentIndex: Ref<number> = ref(0);

  return { currentIndex };
});
