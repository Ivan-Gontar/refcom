<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue";
import type { Ref, ComputedRef } from "vue";
import type { StatementItem } from "../../../types";
import { useGsapForList, useGsapTrembleElement } from "../../../composables";

defineProps<{ statementItems: StatementItem[] }>();

const { gsapListElements, stopTriggerProcess } = useGsapForList();

const { gsapTrembleElement } = useGsapTrembleElement();

const statementPhone: Ref = ref(null);
const statementEmail: Ref = ref(null);
const statementWeb: Ref = ref(null);

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  statementEmail.value,
  statementWeb.value,
]);

//* Анимированное появление элементов при скролле */

onMounted(() => {
  nextTick(() => {
    gsapListElements(gsapElementsArr.value);
    gsapTrembleElement(statementPhone.value);
  });
});

onUnmounted(() => {
  stopTriggerProcess.value;
});
</script>

<template>
  <div class="statement__contact-block-wrapper statement__container-element">
    <div class="statement__address-wrapper">
      <h3 class="statement__address-title title">
        {{ statementItems[0].info.adress.title }}<span>:</span>
      </h3>
      <h3 class="statement__address-subtitle title">
        {{ statementItems[0].info.adress.subtitle }}
      </h3>
    </div>
    <div class="statement__contacts-wrapper">
      <div :id="statementItems[0].info.contacts?.name" class="statement__contacts">
        <h3 class="statement__contacts-title title">
          {{ statementItems[0].info.contacts.title }}<span>:</span>
        </h3>
        <h3 ref="statementPhone" class="statement__contacts-phone title">
          <a href="tel:+79183303341">{{
            statementItems[0].info.contacts.subtitle.phone
          }}</a>
        </h3>
        <h3 ref="statementEmail" class="statement__contacts-email title">
          <a :href="`mailto:${statementItems[0].info.contacts.subtitle.email}`">{{
            statementItems[0].info.contacts.subtitle.email
          }}</a>
        </h3>
        <h3 ref="statementWeb" class="statement__contacts-web title">
          <a href="https://refcom.space/">{{
            statementItems[0].info.contacts.subtitle.web
          }}</a>
        </h3>
      </div>
    </div>
  </div>
</template>

<style scoped lang="sass">
.statement__contact-block-wrapper
  flex-flow: row wrap
  justify-content: space-between
  gap: 2vmax
  z-index: 10

.statement__contacts-wrapper
  justify-items: flex-end

[class*="statement__contacts-"] > a
  all: unset
  cursor: pointer

.statement__contacts-phone::after
  background-image: url(/src/assets/img/png/statement-contact-phone-icon.webp)

.statement__contacts-email::after
  background-image: url(/src/assets/img/png/statement-contact-email-icon.webp)

.statement__contacts-web::after
  background-image: url(/src/assets/img/png/statement-contact-web-icon.webp)
</style>
