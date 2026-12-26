<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { useRoute } from "vue-router";
import type {
  SliderImages,
  CompletedProjects,
  SliderSettings,
  News,
} from "../types";
import { useToggleSubmenu } from "../composables";
import { COMPLETED_PROJECTS, REFCOM_NEWS } from "../constants/constants";
import Slider from "../components/slider/Slider.vue";
import Footer from "../components/footer/Footer.vue";
import Marquee from "../components/announcement/marquee/Marquee.vue";
import CompleteDescription from "../components/complete/CompleteDescription.vue";

const route = useRoute();

const { toggleMenu } = useToggleSubmenu();

const completedProjects: Ref<CompletedProjects> = ref(COMPLETED_PROJECTS);

const news: Ref<News[]> = ref(REFCOM_NEWS);

const toggleMedia: ComputedRef = computed(() => {
  return route.params.id
    ? (completedProjects.value[`${route.params.id}`] as SliderImages[])
    : news.value;
});

const togglePagination: ComputedRef = computed(() => {
  return route.params.id ? true : false;
});

const sliderProps: ComputedRef<SliderSettings | News[]> = computed(() => {
  return {
    carouselSlides: toggleMedia.value,
    navigation: true,
    pagination: togglePagination.value,
    startAutoPlay: false,
    timeout: 5000,
  };
});
</script>

<template>
  <section v-show="!toggleMenu" class="media">
    <div class="media__wrapper">
      <Slider :sliderProps />
    </div>
    <div class="text-block__wrapper">
      <Marquee />
      <CompleteDescription :sliderProps />
    </div>
    <div class="footer__wrapper">
      <Footer />
    </div>
  </section>
</template>

<style scoped lang="sass">
.media
  position: absolute
  top: clamp(5rem, 3.293rem + 9.76vw, 15rem)
  left: 0
  width: 100%
  height: 100%

.media__wrapper,
.text-block__wrapper,
.marquee__wrapper,
.footer__wrapper
  position: relative
</style>
