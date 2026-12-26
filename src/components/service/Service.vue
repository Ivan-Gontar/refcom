<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { ButtonText } from "../../types";
import { useComputedIcon } from "../../composables";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";
import Marquee from "../announcement/marquee/Marquee.vue";
import Button from "../button/Button.vue";

defineOptions({ inheritAttrs: false });

const { clientWidth } = useComputedIcon();

const block: Ref = ref<string>("service");

const buttonText: Ref = ref(ButtonText);

const buttonTextVariant: ComputedRef = computed((): string => buttonText.value.Claim);
</script>

<template>
  <AnnouncementBlock :block :clientWidth />
  <div class="marquee__wrapper">
    <Marquee />
  </div>
  <div v-if="clientWidth < 576" class="button__wrapper">
    <Button :button-text="buttonTextVariant" />
  </div>
</template>

<style scoped lang="sass">
.marquee__wrapper,
.button__wrapper
  position: relative

.marquee__wrapper
  padding: 1rem 0

.button__wrapper
  padding: 2rem 0

.button__wrapper
  display: flex
  justify-content: center
</style>
