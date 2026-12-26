import { defineStore } from "pinia";
import { computed } from "vue";
import type { ComputedRef } from "vue";
import { useRoute } from "vue-router";
import { RouteName } from "../types";

export const useFooterStore = defineStore("footer", () => {
  const route = useRoute();

  const setFooterPositionInComponent: ComputedRef<boolean> = computed(() => {
    return route.name === RouteName.Home ||
      route.name === RouteName.Registration ||
      route.name === RouteName.Statement ||
      route.name === RouteName.Claim
      ? true
      : false;
  });

  return { setFooterPositionInComponent };
});
