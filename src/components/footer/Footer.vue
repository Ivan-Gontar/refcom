<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Ref, ComputedRef } from "vue";
import { FOOTER_ITEMS } from "../../constants/constants";
import FooterItems from "./items/FooterItems.vue";
import { useGsap } from "../../composables";

const footerItems: Ref = ref(FOOTER_ITEMS);

const footerWrapper: Ref = ref(null);

const gsapElement: ComputedRef = computed((): Ref[] => [footerWrapper.value]);

const gsapSettings: Ref<object> = ref({
  delay: 2,
  duration: 1.5,
  scrollTrigger: {
    start: "top bottom", // Начало анимации: верх элемента достигает низа экрана
  },
  opacity: 0,
  x: -200,
  stagger: 2.5,
  ease: "bounce.out",
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(gsapElement.value, gsapElement.value, gsapSettings.value)
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <section class="footer footer-bg">
    <div class="footer__container container">
      <div ref="footerWrapper" class="footer__wrapper">
        <h2 class="footer__title title">
          {{ footerItems.title }}
        </h2>
        <FooterItems :footerItems />
        <div class="footer__line"></div>
        <p class="footer__copyright">
          <a href="#!" class="footer__copyright-link">{{ footerItems.copyright }}</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.footer
  position: relative
  height: auto
  width: 100%

.footer-bg
  background: var(--dark-green)

.footer__container
  padding: 3.75vmax 2vmax 5rem 2vmax

.footer__wrapper
  display: grid
  grid-template-areas: "title . . menu" "line line line line" "copyright copyright copyright copyright"
  justify-content: space-between

.footer__title
  grid-area: title
  font-family: var(--second-family)
  font-size: clamp(1rem, 0.8rem + 1vw, 2rem)

.footer__line
  grid-area: line
  height: 1px
  width: 100%
  max-width: 1800px
  background: var(--white)
  margin: clamp(1.5rem, 3.25vw, 3.75rem) 0

.footer__copyright
  grid-area: copyright

.footer__copyright-link
  font-size: clamp(0.75rem, 0.6rem + 0.75vw, 1.5rem)

@media screen and (max-width: 576px)
  .footer__wrapper
    grid-template-areas: "title" "menu" "line" "copyright"

  .footer__title
    padding-bottom: 1.5rem
    width: 35%

  .footer__copyright
    width: 76%
</style>
