<script setup lang="ts">
import FooterItem from "./item/FooterItem.vue";
import type { FooterItems } from "../../../types";

defineProps<{
  footerItems: FooterItems;
}>();
</script>

<template>
  <ul class="footer__items">
    <FooterItem :footerItems />
  </ul>
</template>

<style scoped lang="sass">
.footer__items
  grid-area: menu
  display: flex
  flex-flow: column nowrap
  gap: clamp(1rem, 1.75vw, 2rem)
</style>
