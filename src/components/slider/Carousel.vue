<script setup lang="ts">
import {
  ref,
  computed,
  watch,
  onMounted,
  onUnmounted,
  onActivated,
  onDeactivated,
} from "vue";
import type { Ref, ComputedRef } from "vue";
import { storeToRefs } from "pinia";
import { useSliderStore } from "../../stores";

const props = defineProps({
  sliderProps: {
    type: Object,
    required: true,
  },
});

const sliderStore = useSliderStore();

const { currentIndex } = storeToRefs(sliderStore);

const currentSlide: Ref<number> = ref(1);
const slideCount: ComputedRef<number> = computed(
  () => props.sliderProps.carouselSlides.length
);
const autoPlayEnabled: Ref<number | boolean | undefined> = ref(
  props.sliderProps.startAutoPlay === undefined
    ? true
    : props.sliderProps.startAutoPlay
);
const timeoutDuration: Ref<number> = ref(
  props.sliderProps.timeout === undefined ? 5000 : props.sliderProps.timeout
);
const pagintationEnabled: ComputedRef<boolean | undefined> = computed(() =>
  props.sliderProps.pagination === undefined
    ? true
    : props.sliderProps.pagination
);
const navEnabled: Ref<boolean | undefined> = ref(
  props.sliderProps.navigation === undefined
    ? true
    : props.sliderProps.navigation
);
let autoPlayInterval: ReturnType<typeof setInterval> | undefined;

const nextSlide = (): void => {
  if (currentSlide.value === slideCount.value) {
    currentSlide.value = 1;
    return;
  }
  currentSlide.value += 1;
};

const prevSlide = (): void => {
  if (currentSlide.value === 1) {
    currentSlide.value = 1;
    return;
  }
  currentSlide.value -= 1;
};

const goToSlide = (index: number): void => {
  currentSlide.value = index + 1;
};

const startAutoPlay = (): void => {
  if (!autoPlayEnabled.value || autoPlayInterval !== undefined) {
    return;
  }

  autoPlayInterval = setInterval(() => {
    nextSlide();
  }, timeoutDuration.value);
};

const stopAutoPlay = (): void => {
  if (autoPlayInterval !== undefined) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = undefined;
  }
};

watch(
  () => currentSlide.value,
  (newVal) => {
    currentIndex.value = newVal - 1;
  }
);

watch(
  () => props.sliderProps.carouselSlides,
  () => {
    currentSlide.value = 1;
  }
);

onMounted(() => {
  currentIndex.value = 0;
  startAutoPlay();
});

onActivated(startAutoPlay);
onDeactivated(stopAutoPlay);
onUnmounted(stopAutoPlay);
</script>

<template>
  <div class="carousel">
    <slot :currentSlide="currentSlide" />

    <!-- Navigation -->

    <div v-if="navEnabled" class="navigate">
      <div class="toggle-page left">
        <i @click="prevSlide" class="chevron-left"></i>
      </div>
      <div class="toggle-page right">
        <i @click="nextSlide" class="chevron-right"></i>
      </div>
    </div>

    <!-- Pagination -->

    <div v-if="pagintationEnabled" class="pagination">
      <span
        @click="goToSlide(index)"
        v-for="(slide, index) in sliderProps.carouselSlides"
        :key="slide.id"
        :class="{ active: index + 1 === currentSlide }"
      >
      </span>
    </div>
  </div>
</template>

<style scoped lang="sass">
.carousel
  display: grid
  grid-template-columns: minmax(0, 1fr)

:deep(.slide)
  grid-area: 1 / 1
  width: 100%

i,
.navigate,
.toggle-page,
.pagination
  display: flex

i,
.pagination,
.navigate
  justify-content: center
  align-items: center

.pagination,
.navigate
  position: absolute

i,
span
  cursor: pointer
  &:active
    transform: scale(0.95)

i,
.active
  background-color: var(--light-green)

.chevron-left,
.chevron-right
  &:after
    display: block
    width: 1.875rem
    height: 1.875rem
    position: relative

.navigate
  padding: 0 1rem
  top: 0
  left: 0
  height: 100%
  width: 100%

.toggle-page
  flex: 1

.right
  justify-content: flex-end

i
  border-radius: 50%
  width: 2.5rem
  height: 2.5rem
  color: var(--white)

.chevron-left::after
  content: url("/src/assets/img/svg/slider-arrow-left.svg")

.chevron-right::after
  content: url("/src/assets/img/svg/slider-arrow-right.svg")

.pagination
  bottom: 1.5rem
  width: 100%
  gap: 1rem

span
  width: 1.25rem
  height: 1.25rem
  border-radius: 50%
  background-color: var(--white)
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)
</style>
