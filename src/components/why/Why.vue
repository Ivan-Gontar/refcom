<script setup lang="ts">
import { ref, reactive, computed } from "vue";
import type { Ref, Reactive, ComputedRef } from "vue";
import type {
  AnimatedCircleType,
  CircleImage,
  CircleSector,
} from "../../types";
import { ANIMATED_CIRCLE } from "../../constants/constants";
import { useComputedIcon } from "../../composables";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";
import AnimatedCircle from "./circle/AnimatedCircle.vue";
import AnimatedCircleSmall from "./circle/AnimatedCircleSmall.vue";

const block: Ref = ref("why");

const animatedCircle: Reactive<
  AnimatedCircleType<CircleImage, CircleSector>[]
> = reactive(ANIMATED_CIRCLE);

const { clientWidth } = useComputedIcon();

const computedIconSize: ComputedRef = computed((): number =>
  clientWidth.value > 1600 ? 80 : 40
);
</script>

<template>
  <section class="why why-bg">
    <div class="why__container container">
      <div
        :class="['why__wrapper', { 'why__wrapper-sm': clientWidth <= 1600 }]"
      >
        <AnnouncementBlock :block />
        <component
          :is="clientWidth > 1600 ? AnimatedCircle : AnimatedCircleSmall"
          :animatedCircle
          :computedIconSize
          keep-alive
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.why
  position: relative
  height: auto
  width: 100%

.why-bg
  background: url(/src/assets/img/png/why-bg-lg.webp) no-repeat center clamp(1rem, 3.5vmin, 3.5rem)
  background-size: cover
  border-radius: 7px

.why-bg::before
  content: ""
  position: absolute
  top: 0
  left: 0
  width: 100%
  height: 100%
  backdrop-filter: blur(2.5px)
  background-color: rgba(38, 38, 38, 0.8)

.why__wrapper
  padding: 2vmax

.why__wrapper-sm
  padding-right: 0
</style>
