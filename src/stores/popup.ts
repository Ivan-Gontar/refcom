import { defineStore } from "pinia";
import { ref, reactive } from "vue";
import type { Ref, Reactive } from "vue";
import type { ResponsePopUpContent } from "../types";

export const usePopUpStore = defineStore("popup", () => {
  const popUp: Ref<HTMLElement | null> = ref(null);

  const popUpContentName: Ref<string> = ref("");

  const responsePopUpContent: Reactive<ResponsePopUpContent> = reactive({
    success: {
      title: "Внимание!",
      warning: "Обрабатывается запрос",
    },
  });

  return { popUp, popUpContentName, responsePopUpContent };
});
