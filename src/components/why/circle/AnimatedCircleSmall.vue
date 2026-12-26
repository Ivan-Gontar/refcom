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

const animatedHalfCircle: Ref = ref(null);

//* Анимированное появление секторов друг за другом */

const gsapElement: ComputedRef = computed((): Ref => animatedHalfCircle.value);

const commonSettings: Ref<object> = ref({
  duration: 3.5,
  stagger: 3.5,
  repeat: -1,
  ease: "power1.out",
});

const gsapSettingsFrom: Ref<object> = ref({
  visibility: "visible",
  opacity: 0,
  autoAlpha: -1,
  rotation: 45,
  transformOrigin: "125% 42.5%",
  ...commonSettings.value,
});

const gsapSettingsTo: Ref<object> = ref({
  visibility: "hidden",
  duration: 3.5,
  delay: 5.5,
  stagger: 3.5,
  ...commonSettings.value,
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(
      animatedHalfCircle.value,
      gsapElement.value,
      gsapSettingsFrom.value,
      gsapSettingsTo.value
    )
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <div class="why__animated-circle-container-sm">
    <div
      ref="animatedHalfCircle"
      v-for="item in animatedCircle"
      :key="item.id"
      class="why__animated-circle-wrapper-sm"
    >
      <img
        :src="item.sector.small.top"
        :alt="item.title"
        class="why__animated-circle-sector-top-sm"
      />
      <h2 class="why__animated-circle-title-sm title">
        {{ item.title }}
      </h2>
      <img
        :src="item.sector.small.center"
        :alt="item.title"
        class="why__animated-circle-sector-sm"
      />
      <img
        :src="item.image.small"
        :alt="item.title"
        class="why__animated-circle-icon-sm"
        :width="computedIconSize"
        :height="computedIconSize"
      />
      <img
        :src="item.sector.small.bottom"
        :alt="item.title"
        class="why__animated-circle-sector-bottom-sm"
      />
    </div>
  </div>
</template>

<style scoped lang="sass">
.why__animated-circle-container-sm,
.why__animated-circle-sector-sm,
.why__animated-circle-icon-sm,
.why__animated-circle-sector-bottom-sm
  position: relative

.why__animated-circle-wrapper-sm,
.why__animated-circle-title-sm
  position: absolute

.why__animated-circle-container-sm
  min-height: 18rem
  height: auto
  width: 100%
  overflow: hidden

.why__animated-circle-wrapper-sm
  top: 0
  right: 0
  display: flex
  flex-flow: column nowrap
  justify-content: flex-end
  align-items: flex-end

.why__animated-circle-title-sm
  top: 6.5rem
  right: 12rem

.why__animated-circle-sector-sm
  right: 3.75rem
  bottom: 1.5rem

.why__animated-circle-icon-sm
  right: 5.5rem
  bottom: 7rem

.why__animated-circle-sector-bottom-sm
  bottom: 5.5rem
</style>
