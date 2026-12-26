<script setup lang="ts">
import HeaderItem from "./item/HeaderItem.vue";
</script>

<template>
  <ul class="header__items">
    <HeaderItem />
  </ul>
</template>

<style scoped lang="sass">
.header__items
  position: relative
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, auto))
  align-items: center
  justify-items: start
  height: 100%

@media screen and (max-width: 1400px)
  .header__items
    grid-template-columns: auto
    row-gap: 1rem
    align-items: flex-start
    justify-content: center
    text-align: right
</style>
