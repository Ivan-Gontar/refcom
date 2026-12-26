<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue";
import type { Ref, ComputedRef } from "vue";
import { storeToRefs } from "pinia";
import { usePopUpStore } from "../stores";
import {
  useStatement,
  useToggleSubmenu,
  useGsapForList,
  useComputedIcon,
  useGsapPopUp,
} from "../composables";
import ContactInfo from "../components/statement/contact/ContactInfo.vue";
import StatementCapability from "../components/statement/capability/StatementCapability.vue";
import PopUp from "../components/popup/PopUp.vue";

const { statementItems } = useStatement();

const { toggleMenu, checkboxState } = useToggleSubmenu();

const { clientWidth } = useComputedIcon();

const competenceCard: Ref = ref(null);

const competenceAnnounce: Ref = ref(null);

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  competenceAnnounce.value,
  competenceCard.value,
]);

const { gsapListElements, stopTriggerProcess } = useGsapForList();

const { gsapPopUp, play, timeline } = useGsapPopUp();

const usePopUp = usePopUpStore();

const { popUp, popUpContentName } = storeToRefs(usePopUp);

// * Передача данных в store для попапа */

const setPopUpContentName = computed(() => (name: string): string => {
  return (popUpContentName.value = name);
});

const refcomTitle: ComputedRef = computed((): string => {
  return statementItems.value[0].about.title;
});

const mapCardsElement: ComputedRef = computed((): object | undefined => {
  return statementItems.value[0].competence.cards.find((card) => {
    if (card && card.name === popUpContentName.value) {
      return card;
    }
  });
});

const gsapPopUpSettings: Ref<object> = ref({
  duration: 3.5,
  delay: 0,
  autoAlpha: 1,
  zIndex: 1,
  scale: 1,
  ease: "power4.out",
  onComplete: () => timeline?.value.reverse(),
});

//* Анимированное появление элементов при скролле */

onMounted((): void => {
  nextTick((): void => gsapListElements(gsapElementsArr.value));
});

onUnmounted((): void => {
  stopTriggerProcess.value;
});

// * Анимированное появление попапа при наведении на карточку компетенции */

onMounted((): void => {
  gsapPopUp(popUp.value, gsapPopUpSettings.value);
});
</script>

<template>
  <section class="statement statement-bg">
    <div class="statement__container">
      <div
        :class="[
          'statement__wrapper',
          { 'statement__wrapper-none': toggleMenu || checkboxState },
        ]"
      >
        <ContactInfo v-if="clientWidth > 992" :statementItems />
        <!-- Statement Capability block for fullwidth background start -->
        <StatementCapability v-if="clientWidth > 992" :statementItems />
        <!-- Statement Capability block for fullwidth background end -->
        <div class="statement__info-block statement__container-element">
          <div class="statement__info-about">
            <div class="statement__about-title-wrapper">
              <h3 class="statement__about-title title">
                {{ statementItems[0].about.title }}
              </h3>
              <img
                :src="statementItems[0].about.image"
                alt="Statement Title Image"
                class="statement__about-title-img"
              />
            </div>
            <div class="statement__info-announce-wrapper">
              <div
                ref="competenceAnnounce"
                v-for="item in statementItems[0].about.announce"
                :key="item.id"
                class="statement__info-announce-section-wrapper"
              >
                <h3 class="statement__info-announce-title title">
                  {{ item.title }}
                </h3>
                <h3 class="statement__info-announce-description title">
                  {{ item.description }}
                </h3>
              </div>
            </div>
          </div>
          <div
            :id="statementItems[0].competence.name"
            class="statement__competences-block"
          >
            <div class="statement__competences-wrapper">
              <div class="statement__competences-title-wrapper">
                <h3 class="statement__competences-title title">
                  {{ statementItems[0].competence.title }}
                </h3>
              </div>
              <div class="statement__competences-cards">
                <div
                  ref="competenceCard"
                  v-for="card in statementItems[0].competence.cards"
                  :key="card.id"
                  :id="card.name"
                  @click.capture="
                    play;
                    setPopUpContentName(card.name);
                  "
                  class="statement__competences-card"
                >
                  <img
                    :src="card.image"
                    alt="Statement competences card image"
                    class="statement__competences-card-img"
                  />
                  <div class="statement__competences-card-wrapper">
                    <h2 class="statement__competences-card-title title">
                      {{ card.title }}
                    </h2>
                    <h3 class="statement__competences-card-description title">
                      {{ card.description }}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ContactInfo v-if="clientWidth <= 992" :statementItems />
    </div>
    <PopUp :statementItems :refcomTitle :mapCardsElement />
  </section>
</template>

<style scoped lang="sass">
.statement
  z-index: 0

.statement-bg
  background: var(--white)

.statement__wrapper-none
  display: none

.statement__info-block
  gap: 1rem
  height: clamp(77rem, 89.854rem + -20.71vw, 65rem)

.statement__info-about
  gap: 2rem

.statement__about-title-wrapper
  justify-content: space-between
  width: 50%
  height: auto
  padding-right: 1rem
  border-right: 2px solid var(--light-green)

.statement__about-title
  font-size: clamp(1.5rem, 1.244rem + 1.46vw, 3rem)
  color: var(--dark-green)

.statement__about-title-img
  width: 20rem

.statement__info-announce-wrapper
  width: 50%
  gap: 1rem

.statement__info-announce-section-wrapper
  gap: 0.5rem

.statement__competences-block
  bottom: clamp(20.938rem, -0.353rem + 34.3vw, 40.813rem)

.statement__competences-title-wrapper
  align-items: center
  justify-content: center
  min-height: clamp(5rem, 3.293rem + 9.76vw, 15rem)
  background: var(--light-green)

.statement__competences-title
  font-size: clamp(1.5rem, 1.244rem + 1.46vw, 3rem)
  text-transform: uppercase
  text-align: center
  color: var(--dark-green)

.statement__competences-cards
  align-items: center
  gap: 3rem
  padding: 5rem 0
  background: var(--dark-green)

.statement__competences-card-wrapper
  gap: clamp(1.25rem, 1rem + 1.25vw, 2.5rem)
  width: 75%

.statement__competences-card-img
  height: clamp(2.5rem, 2rem + 2.5vw, 5rem)
  align-self: center
  margin: 0 auto

.statement__competences-card
  justify-content: space-between
  width: 90%

.statement__competences-card-title,
.statement__competences-card-description,
.statement__competences-card-img
  &:hover, &:focus, &:active
    transform: translate(0.01rem) scale(1.025)
    transition: all 0.3s ease
    cursor: pointer
    user-select: none

.statement__competences-card-title
  font-size: clamp(1.5rem, 1.244rem + 1.46vw, 3rem)
  color: var(--light-green)

.statement__competences-card-description
  font-size: clamp(0.75rem, 0.6rem + 0.75vw, 1.5rem)
  color: var(--white)

@media screen and (max-width: 992px)
  .statement__info-block
    flex-wrap: wrap
    height: 100%

  .statement__competences-block
    top: 0
    bottom: 0
</style>
