<script setup lang="ts">
import type { ToggleFormProps } from "../../../types";

defineProps<ToggleFormProps>();
</script>

<template>
  <section class="toggle-form">
    <div class="toggle-form__container container">
      <div
        :class="[
          'toggle-form__wrapper',
          { 'toggle-form__wrapper-none': toggleMenu || checkboxState },
        ]"
      >
        <div class="toggle-form__title title">{{ title }}</div>
        <slot name="form"></slot>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.toggle-form
  position: absolute
  top: clamp(7rem, 20vw, 15rem)
  left: 0
  width: 100%
  z-index: 1

.toggle-form__container
  position: relative
  padding: 2vmax

.toggle-form__wrapper
  position: relative
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr))
  gap: 2rem

.toggle-form__wrapper-none
  display: none

.toggle-form__title
  position: relative
  font-family: var(--third-family)
  font-weight: 400
  font-size: clamp(1.5rem, 1.2rem + 1.5vw, 3rem)
  line-height: 120%
  color: var(--white)
</style>
