<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import { SLIDER_IMAGES } from "../constants/constants";
import type { SliderImages } from "../types";
import Intro from "../components/intro/Intro.vue";
import About from "../components/about/About.vue";
import Solution from "../components/solution/Solution.vue";
import Service from "../components/service/Service.vue";
import Target from "../components/target/Target.vue";
import Why from "../components/why/Why.vue";
import Support from "../components/support/Support.vue";
import Slider from "../components/slider/Slider.vue";
import Partners from "../components/partners/Partners.vue";

const carouselSlides: Ref<SliderImages[]> = ref(SLIDER_IMAGES);

const sliderProps: Ref = ref({
  carouselSlides: carouselSlides,
  navigation: false,
  pagination: true,
  startAutoPlay: true,
  timeout: 5000,
});
</script>

<template>
  <component
    v-for="item in [
      { id: 1, component: Intro },
      { id: 2, component: About },
      { id: 3, component: Solution },
      { id: 4, component: Service },
      { id: 5, component: Target },
      { id: 6, component: Why },
      { id: 7, component: Support },
      {
        id: 8,
        component: Slider,
        sliderProps: sliderProps,
      },
      { id: 9, component: Partners },
    ]"
    :is="item.component"
    :key="item.id"
    :sliderProps="item.sliderProps"
  />
</template>
