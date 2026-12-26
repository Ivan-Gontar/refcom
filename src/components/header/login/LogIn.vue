<script setup lang="ts">
import { ButtonText, RoutePath } from "../../../types";

defineProps<{ logIn: string }>();
</script>

<template>
  <li class="menu-item">
    <router-link
      :to="logIn !== ButtonText.Login ? RoutePath.Home : RoutePath.Registration"
      :class="['header__item-link', 'log-in', 'menu-item']"
      >{{ logIn }}</router-link
    >
  </li>
</template>

<style scoped lang="sass">
.header__item-link::after
  display: none

.log-in
  font-weight: 600
</style>
