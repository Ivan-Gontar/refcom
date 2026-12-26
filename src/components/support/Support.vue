<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { ButtonText } from "../../types";
import { useComputedIcon } from "../../composables";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";
import Button from "../button/Button.vue";

defineOptions({ inheritAttrs: false });

const { clientWidth } = useComputedIcon();

const block: Ref = ref<string>("support");

const buttonText: Ref = ref(ButtonText);

const buttonTextVariant: ComputedRef = computed((): string => buttonText.value.Detail);
</script>

<template>
  <AnnouncementBlock :block :clientWidth />
  <div v-if="clientWidth < 576" class="button__wrapper">
    <Button :button-text="buttonTextVariant" />
  </div>
</template>

<style scoped lang="sass">
.button__wrapper
  display: flex
  justify-content: center
  margin-bottom: 1.5rem
</style>
