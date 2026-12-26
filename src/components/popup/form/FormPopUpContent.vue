<script setup lang="ts">
import type { PropType } from "vue";
import type { ResponsePopUpContent } from "../../../types";

defineProps({
  responsePopUpContent: {
    type: Object as PropType<ResponsePopUpContent>,
    required: false,
  },
});
</script>

<template>
  <div class="form-popup__wrapper">
    <h2
      :class="[
        'form-popup__title',
        'title',
        { 'form-popup-error': responsePopUpContent?.error },
      ]"
    >
      {{
        responsePopUpContent?.success
          ? responsePopUpContent?.success.title
          : responsePopUpContent?.error?.title
      }}
    </h2>
    <h3
      :class="[
        'form-popup__warning',
        'title',
        { 'form-popup-error': responsePopUpContent?.error },
      ]"
    >
      {{
        responsePopUpContent?.success
          ? responsePopUpContent?.success.warning
          : responsePopUpContent?.error?.warning
      }}
    </h3>
  </div>
</template>

<style scoped lang="sass">
.form-popup__wrapper
  display: flex
  flex-flow: column nowrap
  gap: 1.5rem

.form-popup__title,
.form-popup__warning
  font-family: var(--third-family)
  font-size: clamp(0.75rem, 0.6rem + 0.75vw, 1.5rem)
  font-weight: 500
  text-decoration: none
  color: var(--gray)

.form-popup-error
  color: var(--label-red-arrow)
</style>
