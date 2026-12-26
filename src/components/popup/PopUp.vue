<script setup lang="ts">
import { ref } from "vue";
import type { Ref, PropType } from "vue";
import { storeToRefs } from "pinia";
import { usePopUpStore } from "../../stores";
import type { ResponsePopUpContent } from "../../types";
import CardPopUpContent from "./card/CardPopUpContent.vue";
import FormPopUpContent from "./form/FormPopUpContent.vue";

defineProps({
  statementItems: {
    type: Array,
    required: false,
  },
  refcomTitle: {
    type: String,
    required: false,
  },
  mapCardsElement: {
    type: Object,
    required: false,
  },
  responsePopUpContent: {
    type: Object as PropType<ResponsePopUpContent>,
  },
});

const usePopUp = usePopUpStore();

const { popUp } = storeToRefs(usePopUp);

const popUpCard: Ref<string> = ref("popup-card");

const popUpForm: Ref<string> = ref("popup-form");
</script>

<template>
  <section
    ref="popUp"
    :class="['popup', 'popup-visible', mapCardsElement ? popUpCard : popUpForm]"
  >
    <div class="popup-content">
      <div class="popup-content-inner-border">
        <component
          :is="mapCardsElement ? CardPopUpContent : FormPopUpContent"
          :refcomTitle
          :mapCardsElement
          :responsePopUpContent
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.popup
  position: fixed
  width: 100%
  height: 100%
  background: transparent
  z-index: 1

.popup-card
  top: 0
  left: 0
  scale: 0

.popup-form
  top: -100%
  left: 0

.popup-visible
  display: flex
  flex-flow: row nowrap
  justify-content: center
  align-items: center
  padding: 2vmax
  user-select: none
  visibility: hidden

.popup-content
  max-width: 65rem
  background: var(--dark-bg)
  border-radius: 5px
  padding: 0.5rem
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2)
  transition: transform 0.1s ease-out, box-shadow 0.3s ease-out
  border: 1px solid var(--dark-bg-opacity)
  &:active
    transform: scale(0.99)

  .popup-content-inner-border
    width: 100%
    height: 100%
    padding: clamp(3rem, 2.6rem + 2vw, 5rem)
    border: 1px solid var(--gray)
    border-radius: 5px
</style>
