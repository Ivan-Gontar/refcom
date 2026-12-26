<script setup lang="ts">
import type { ComputedIcon } from "../../../types";

defineProps<ComputedIcon>();
</script>

<template>
  <a v-if="computedIcon" href="#!" class="header__item-link">
    <img :src="computedIcon(item)" alt="Menu Image" />
  </a>
  <a v-else-if="logoSmall" href="#!" class="header__item-link">
    <img :src="logoSmall" alt="Menu Image" />
  </a>
</template>

<style scoped lang="sass">
.header__item-link::after
  display: none
</style>
