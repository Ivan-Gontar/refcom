<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, onUpdated } from "vue";
import type { ComputedRef, Ref } from "vue";
import { storeToRefs } from "pinia";
import { useSliderStore } from "../../stores";
import { useGsapСompleteProjects } from "../../composables";

defineProps({
  sliderProps: {
    type: Object,
    required: false,
  },
});

const sliderStore = useSliderStore();

const { currentIndex } = storeToRefs(sliderStore);

const descriptionTitle: Ref<HTMLElement | null> = ref(null);

const descriptionText: Ref<HTMLElement | null> = ref(null);

const descriptionElementsArr: ComputedRef = computed(() => [
  descriptionTitle.value,
  descriptionText.value,
]);

const { gsap, context, gsapСompleteProjects } = useGsapСompleteProjects();

// * Анимирования текста при переходе к слайду */

onUpdated(() => {
  context.value = gsap.context(() =>
    gsapСompleteProjects(descriptionElementsArr.value)
  );
});

onMounted(() => {
  context.value = gsap.context(() =>
    gsapСompleteProjects(descriptionElementsArr.value)
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <section class="description description-bg">
    <div class="description__container container">
      <div class="description__wrapper">
        <h2 ref="descriptionTitle" class="description__title title">
          {{ sliderProps?.carouselSlides[currentIndex]?.title }}
        </h2>
        <h3 ref="descriptionText" class="description__text title">
          {{ sliderProps?.carouselSlides[currentIndex]?.description }}
        </h3>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.description
  position: relative
  min-height: 20rem
  height: 100%
  z-index: -1

.description-bg
  background: var(--dark-bg)

.description__container
  position: relative
  width: 100%
  height: 100%
  display: flex
  justify-content: center

.description__wrapper
  display: flex
  flex-flow: column nowrap
  align-items: center
  gap: 2vmax
  height: 100%
  width: 50%
  padding: 2vmax 0
  word-wrap: break-word

.description__title,
.description__text
  display: inline-block
  opacity: 0
  font-family: var(--third-family)
  font-weight: 400
  text-align: center

.description__title
  font-size: clamp(1rem, 0.915rem + 0.49vw, 1.5rem)
  color: var(--gray)

.description__text
  font-size: clamp(0.8rem, 0.715rem + 0.49vw, 1.2rem)
  color: var(--light-green)

@media screen and (max-width: 576px)
  .description__wrapper
    width: 75%
</style>
