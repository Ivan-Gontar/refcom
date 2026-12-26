<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Ref, ComputedRef } from "vue";
import type { TargetCards } from "../../../types";
import { useGsap } from "../../../composables";

defineProps<{
  targetCard: TargetCards<string>[];
}>();

const targetImage: Ref = ref(null);

const targetTitle: Ref = ref(null);

const targetTitleBg: Ref = ref(null);

//* Анимированное появление карточек и их элементов при скролле */

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  targetImage.value,
  targetTitle.value,
  targetTitleBg.value,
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
    gsapElements(targetImage.value, gsapElementsArr.value, gsapSettings.value)
  );
});

onUnmounted(() => context.value.revert());
</script>
<template>
  <div v-for="card in targetCard" :key="card.id" class="target__card">
    <img
      ref="targetImage"
      :src="card.image"
      :alt="card.title"
      class="target__img"
    />
    <h2 ref="targetTitle" class="target__title title">{{ card.title }}</h2>
    <div ref="targetTitleBg" class="target__title-bg"></div>
  </div>
</template>
<style scoped lang="sass">
.target__card
  position: relative

.target__title
  position: absolute
  bottom: clamp(2rem, 4vmin, 4rem)
  left: clamp(1.25rem, 2.5vmax, 3rem)
  font-size: clamp(1.25rem, 0.047rem + 1.94vw, 2.375rem)
  font-weight: 400
  color: var(--light-green)
  z-index: 1

.target__title-bg
  position: absolute
  bottom: 0
  left: 0
  filter: blur(0px)
  background: linear-gradient(360deg, rgba(0, 0, 0, 0.84) 0%, rgba(51, 51, 51, 0.44) 100%)
  border-radius: 0 0 7px 7px
  width: 100%
  height: clamp(7.5rem, 10.5vmax, 12.5rem)

@media screen and (max-width: 992px)
  .target__title
    font-size: 1rem

@media screen and (max-width: 462px)
  .target__title
    font-size: 1.5rem

@media screen and (max-width: 350px)
  .target__title
    font-size: 1rem
</style>
