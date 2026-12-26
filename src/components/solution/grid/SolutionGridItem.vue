<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";
import type { ComputedRef } from "vue";
import type { Ref } from "vue";
import Button from "../../button/Button.vue";
import type { ButtonText, SolutionItems } from "../../../types";
import { useGsap } from "../../../composables";

defineProps<{
  button: typeof ButtonText;
  solutionItem: string[];
  solutionItems: SolutionItems;
}>();

const solutionTitle: Ref = ref(null);

const solutionSubTitle: Ref = ref(null);

const solutionDescription: Ref = ref(null);

const solutionButton: Ref = ref(null);

const solutionImage: Ref = ref(null);

//* Анимированное появление элементов при скролле */

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  solutionTitle.value,
  solutionSubTitle.value,
  solutionDescription.value,
  solutionButton.value,
  solutionImage.value,
]);

const gsapSettings: Ref<object> = ref({
  duration: 0.5,
  opacity: 0,
  x: -200,
  stagger: 0.5,
  ease: "bounce.out",
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(solutionTitle.value, gsapElementsArr.value, gsapSettings.value)
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <div
    v-for="(item, index) in solutionItem"
    :class="['solution__storage', { 'solution__storage-reverse': index }]"
    :key="item[index]"
  >
    <h2
      ref="solutionTitle"
      class="solution__title solution__title-position title"
    >
      {{ solutionItems.title(index) }}
    </h2>
    <h3
      ref="solutionSubTitle"
      class="solution__sub-title solution__sub-title-position title"
    >
      {{ solutionItems.subtitle(index) }}
    </h3>
    <p
      ref="solutionDescription"
      class="solution__description solution__description-position title"
    >
      {{ solutionItems.description(index) }}
    </p>
    <img
      ref="solutionImage"
      :src="solutionItems.image(index)"
      alt="Fruit Storage"
      class="solution__img"
    />
    <div ref="solutionButton" class="solution__button">
      <Button :button-text="button.Claim" />
    </div>
  </div>
</template>

<style scoped lang="sass">
.solution__title,
.solution__sub-title
  color: var(--white)

.solution__storage
  display: grid
  grid-template-areas: "title . . ." "subtitle image image image" "description image image image" "button image image image"
  grid-column-gap: 3.75rem

.solution__storage-reverse
    grid-template-areas: ". . . title" "image image image subtitle" "image image image description" "image image image button"

.solution__title
  font-weight: 400
  font-size: clamp(1.5rem, 1.325rem + 0.88vw, 2.375rem)
  line-height: 120%

.solution__title-position
  grid-area: title
  padding-bottom: clamp(1.5rem, 5vw, 4.375rem)

.solution__sub-title
  font-weight: 500
  font-size: clamp(1rem, 0.8rem + 1vw, 2rem)
  line-height: 100%

.solution__sub-title-position
  grid-area: subtitle

.solution__description
  max-width: 28rem
  font-weight: 400
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.5rem)
  line-height: 100%
  color: var(--gray)

.solution__description-position
  grid-area: description
  grid-row: 2 / 3
  align-self: center
  margin: clamp(0.25rem, 2.5vw, 1.5rem) 0

.solution__img
  grid-area: image
  justify-self: stretch

.solution__button
  grid-area: button
  grid-row: 3 / 5
  align-self: start
  justify-self: start

@media screen and (max-width: 992px)
  .solution__description-position,
  .solution__button
    grid-row: inherit

  .solution__storage
    grid-template-areas: "title" "subtitle" "description" "image" "button"
    grid-row-gap: 1.25rem

  .solution__button
    justify-self: center
</style>
