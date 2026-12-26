<script setup lang="ts">
import { ButtonText, RoutePath, RouteName } from "../../../../types";
import {
  useComputedIcon,
  useToggleSubmenu,
  useSmallScreenItems,
} from "../../../../composables";
import Burger from "../../burger/Burger.vue";
import Logo from "../../logo/Logo.vue";
import LogIn from "../../login/LogIn.vue";
import HeaderSubItems from "./subitems/HeaderSubItems.vue";

const { computedIcon, checkBreakPoint } = useComputedIcon();

const { setActiveItem, getActiveItem, menuItems, checkboxState } = useToggleSubmenu();

const { logoSmall } = useSmallScreenItems();
</script>

<template>
  <router-view v-slot="{ route }">
    <li
      v-if="checkboxState || checkBreakPoint"
      v-for="item in menuItems"
      :key="item.id"
      :class="[
        'header__item',
        'menu-item',
        { active: getActiveItem(item.id) && !item.icon },
      ]"
      @click="setActiveItem(item.id)"
    >
      <a
        v-if="item.name !== ButtonText.Login"
        :class="['header__item-link', 'menu-item', { rotate: getActiveItem(item.id) }]"
        >{{ item.name }}</a
      >
      <router-link
        v-else
        :to="route.name !== RouteName.Home ? RoutePath.Home : RoutePath.Registration"
        :class="['header__item-link', 'menu-item', { rotate: getActiveItem(item.id) }]"
        >{{
          route.name !== RouteName.Home ? ButtonText.Exit : ButtonText.Login
        }}</router-link
      >
      <Logo
        v-if="item.icon && checkBreakPoint"
        :computedIcon="computedIcon"
        :item="item"
      />
      <HeaderSubItems :getActiveItem="getActiveItem" :item="item" />
    </li>
    <li v-if="!checkBreakPoint" class="header__item burger-item menu-item">
      <div :class="['header-small', { active: checkboxState }]">
        <LogIn
          v-if="!checkboxState"
          :logIn="route.name !== RouteName.Home ? ButtonText.Exit : ButtonText.Login"
        />
        <Logo v-if="!checkboxState" :logoSmall="logoSmall" />
        <Burger v-model="checkboxState" />
      </div>
    </li>
  </router-view>
</template>

<style scoped lang="sass">
.header__item
  position: relative
  padding: 0.75rem 1rem
  z-index: 1
  & > ul
    list-style-type: none
  &:nth-child(n + 4)
    justify-self: flex-end
  &:last-child
    font-weight: 600
  &:nth-child(3) > a::after,
  &:nth-child(6) > a::after,
  &:nth-child(7) > a::after
    content: none

.header__item.active
  background: var(--header-item-active)

.header-small
  position: relative
  left: 0
  display: flex
  flex-flow: row wrap
  width: 90vw
  justify-content: space-between
  align-items: center

.header-small.active
  flex-direction: row-reverse

@media screen and (max-width: 1800px)
  .header__item
    &:nth-child(3)
      grid-row: 1
      grid-column: 1

@media screen and (max-width: 1400px)
  .header__item
    position: inherit
    height: 10%
    justify-self: flex-end
    align-items: flex-end
    &:nth-child(7)
      grid-row: 1
      grid-column: 1

  .burger-item > a::after
    display: none

  .header__item.active
    background: inherit

  .header__sub-items
    position: inherit
    background: inherit
</style>
