<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { useRouter } from "vue-router";
import { RouteName } from "../../../../types";
import type { FooterItems, CompletedProjects } from "../../../../types";
import { COMPLETED_PROJECTS } from "../../../../constants/constants";

defineProps<{
  footerItems: FooterItems;
}>();

const router = useRouter();

const completedProjects: Ref<CompletedProjects> = ref(COMPLETED_PROJECTS);

// Выбирает случайные слайды из массива оконченных проектов при нажати на сслыку "Работы" в футере
const randomCompletedProject = () => {
  return Object.keys(completedProjects.value)[
    Math.floor(Math.random() * Object.keys(completedProjects.value).length)
  ];
};

const toggleFooterMenuLink: ComputedRef = computed(() => (item: any) => {
  item.slug && item.routeId ? (item.routeId = randomCompletedProject()) : null;
  router.push({
    name: `${item.slug ? RouteName.Media : RouteName.Statement}`,
    params: { id: item.routeId ? item.routeId : "" },
    hash: `${item.anchor ? item.anchor : ""}`,
  });
});
</script>

<template>
  <li v-for="item in footerItems.menuItems" :key="item.id" class="footer__item">
    <a @click="toggleFooterMenuLink(item)" class="footer__item-link">{{
      item.name
    }}</a>
  </li>
</template>

<style scoped lang="sass">
.footer__item
  &:first-child
    padding-bottom: clamp(0.05rem, 0.5vw, 0.75rem)
  &:first-child > a.footer__item-link
    color: var(--light-green)

.footer__item-link
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.5rem)
</style>
