<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Ref, ComputedRef } from "vue";
import type {
  AnimatedCircleType,
  CircleImage,
  CircleSector,
} from "../../../types";
import { useGsap } from "../../../composables";

defineProps<{
  animatedCircle: AnimatedCircleType<CircleImage, CircleSector>[];
  computedIconSize: number;
}>();

const animatedCircleSector: Ref = ref(null);

//* Анимированное появление секторов при скролле */

const gsapElement: ComputedRef = computed(
  (): Ref => animatedCircleSector.value
);

const gsapSettings: Ref<object> = ref({
  delay: 1.5,
  duration: 5,
  opacity: 0,
  stagger: 1.5,
  repeat: -1,
  ease: "power3.out",
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(
      animatedCircleSector.value,
      gsapElement.value,
      gsapSettings.value
    )
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <div class="why__animated-circle-container">
    <div
      ref="animatedCircleSector"
      v-for="item in animatedCircle"
      :key="item.id"
      :class="`why__animated-circle-wrapper-${item.id}`"
    >
      <h2 :class="[`why__animated-circle-title-${item.id}`, 'title']">
        {{ item.title }}
      </h2>
      <img
        :src="item.sector.large"
        alt="Circle Sector"
        class="why__animated-circle-sector"
      />
      <img
        :src="item.image.large"
        :alt="item.image.large"
        :class="`why__animated-circle-icon-${item.id}`"
        :width="computedIconSize"
        :height="computedIconSize"
      />
    </div>
  </div>
</template>

<style scoped lang="sass">
.why__animated-circle-container
  position: relative
  height: auto
  width: 100%
  overflow: hidden

[class*="why__animated-circle-wrapper-"]
  position: relative
  display: flex
  justify-content: center

.why__animated-circle-wrapper-1
  margin-top: 5rem

.why__animated-circle-wrapper-2
  transform: rotate(72deg)
  left: 11.75rem
  bottom: 1rem

.why__animated-circle-wrapper-3
  transform: rotate(144deg)
  left: 7.75rem
  bottom: -3.75rem

.why__animated-circle-wrapper-4
  transform: rotate(216deg)
  left: -6.25rem
  bottom: 4.5rem

.why__animated-circle-wrapper-5
  transform: rotate(288deg)
  left: -11.25rem
  bottom: 26.75rem

[class*="why__animated-circle-title-"]
  position: absolute
  top: -5rem

.why__animated-circle-title-1
  top: -5rem
  right: clamp(40rem, 40vmax, 45rem)

.why__animated-circle-title-2
  transform: rotate(-72deg)
  top: -19rem
  right: clamp(28rem, 30vmax, 32rem)

.why__animated-circle-title-3
  transform: rotate(-144deg)
  top: -11.5rem
  right: clamp(52rem, 54vmax, 56rem)

.why__animated-circle-title-4
  transform: rotate(-216deg)
  top: -9rem
  right: clamp(28rem, 28vmax, 35rem)

.why__animated-circle-title-5
  transform: rotate(-288deg)
  top: -10rem
  right: clamp(43rem, 43vmax, 50rem)

[class*="why__animated-circle-icon-"]
  position: absolute
  top: 1.5rem

.why__animated-circle-icon-2
  transform: rotate(-72deg)

.why__animated-circle-icon-3
  transform: rotate(-144deg)

.why__animated-circle-icon-4
  transform: rotate(-216deg)

.why__animated-circle-icon-5
  transform: rotate(-288deg)
</style>
