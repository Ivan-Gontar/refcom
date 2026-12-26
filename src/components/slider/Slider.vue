<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import Carousel from "./Carousel.vue";
import Slide from "./Slide.vue";

defineProps({
  sliderProps: {
    type: Object,
    required: true,
  },
});

const videoWidth: Ref<boolean> = ref(true);

const toggleVideoWidth: ComputedRef = computed(() => {
  videoWidth.value = !videoWidth.value;
});
</script>

<template>
  <div class="home">
    <Carousel :sliderProps class="carousel" v-slot="{ currentSlide }">
      <Slide
        v-for="(slide, index) in sliderProps.carouselSlides"
        :key="slide.id"
      >
        <div v-show="currentSlide === (index as number) + 1" class="slide-info">
          <img v-if="!slide.video" :src="slide.img" alt="Slider" />
          <video
            @click="toggleVideoWidth"
            v-else
            controls
            preload="metadata"
            :width="videoWidth ? '250' : '100%'"
            class="slide-video"
          >
            <source :src="slide.video" type="video/mp4" />
            Ваш браузер не поддерживает встроенные видео
          </video>
        </div>
      </Slide>
    </Carousel>
  </div>
</template>

<style scoped lang="sass">
.carousel
  position: relative
  width: 100%
  height: auto
  object-fit: contain

.slide-info
  position: relative
  display: flex
  justify-content: center
  width: 100%
  height: auto

img
  display: block
  width: 100%
  min-width: 0
  height: auto
  object-fit: contain

:deep(.slide-info.slide-enter-active),
:deep(.slide-info.slide-leave-active)
  transition: opacity 0.35s ease-in-out

:deep(.slide-info.slide-enter-from),
:deep(.slide-info.slide-leave-to)
  opacity: 0

.slide-video
  position: absolute
  z-index: 1
  height: 100%
  cursor: pointer
  transition: width 0.3s ease-in-out
</style>
