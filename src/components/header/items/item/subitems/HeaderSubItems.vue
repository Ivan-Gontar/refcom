<script setup lang="ts">
import {
  useToggleSubmenu,
  useMenuItemsRouting,
} from "../../../../../composables";
import type { HeaderActiveItem } from "../../../../../types";

defineProps<HeaderActiveItem>();

const { getRouteName, getIdName } = useMenuItemsRouting();

const { checkboxState } = useToggleSubmenu();
</script>

<template>
  <transition>
    <ul
      v-if="getActiveItem(item.id) && item.items.length"
      class="header__sub-items header__sub-items-wrap"
    >
      <li
        v-for="subItem in item.items"
        :key="subItem.id"
        class="header__sub-item"
      >
        <router-link
          :to="{
            name: getRouteName(item),
            params: { id: getIdName(item, subItem) },
            hash: subItem?.anchor,
          }"
          @click="checkboxState = false"
          class="header__sub-item-link menu-item"
          >{{ subItem.name }}</router-link
        >
      </li>
    </ul>
  </transition>
</template>

<style scoped lang="sass">
.header__sub-items
  position: absolute
  top: 110%
  left: 0
  gap: 1rem
  width: 320px
  height: auto
  background: var(--header-sub-menu-bg)
  z-index: 1

.header__sub-items-wrap
  padding: 1.75rem

@media screen and (max-width: 1400px)
  .header__sub-items
    left: 0
</style>
