<script setup lang="ts">
import { ref, watch } from "vue";
import type { BurgerModelValue } from "../../../types";

const props = defineProps<BurgerModelValue>();

const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();

const isChecked = ref<boolean>(props.modelValue);

const updateValue = (event: Event): void => {
  isChecked.value = (event.target as HTMLInputElement)?.checked;
  emit("update:modelValue", isChecked.value);
};

watch(
  () => props.modelValue,
  (value) => {
    isChecked.value = value;
  }
);
</script>

<template>
  <input
    type="checkbox"
    id="burger-checkbox"
    class="burger-checkbox"
    :checked="isChecked"
    @change="updateValue"
  />
  <label for="burger-checkbox" class="burger burger-position"></label>
</template>

<style scoped lang="sass">
.burger-checkbox
  position: absolute
  visibility: hidden

.burger
  cursor: pointer
  display: block
  position: relative
  border: none
  background: transparent
  width: 26px
  height: 32px

.burger::before,
.burger::after
  content: ""
  left: 0
  position: absolute
  display: block
  width: 100%
  height: 2.15px
  background: var(--white)

.burger::before
  top: 7px
  box-shadow: 0 7.5px 0 var(--white)
  transition: box-shadow 0.3s 0.15s, top 0.3s 0.15s, transform 0.3s

.burger::after
  bottom: 8px
  transition: bottom 0.3s 0.15s, transform 0.3s

.burger-checkbox:checked + .burger::before
  top: 13px
  width: 90%
  height: 2.5px
  transform: rotate(45deg)
  box-shadow: 0 0px 0 var(--white)
  transition: box-shadow 0.15s, top 0.3s, transform 0.3s 0.15s

.burger-checkbox:checked + .burger::after
  bottom: 17px
  width: 90%
  height: 2.5px
  transform: rotate(-45deg)
  transition: bottom 0.3s, transform 0.3s 0.15s
</style>
