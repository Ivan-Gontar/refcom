<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from "vue";
import type { ComputedRef, Ref } from "vue";
import Button from "../button/Button.vue";
import { IntroItems } from "../../types";
import { ButtonText } from "../../types";
import { useGsap } from "../../composables";

const introTitle: Ref = ref(null);

const introSubTitle: Ref = ref(null);

const introButton: Ref = ref(null);

const button = ref(ButtonText);

//* Анимированное появление элементов основного разворота сайта при загрузке */

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  introTitle.value,
  introSubTitle.value,
  introButton.value,
]);

const gsapSettings: Ref<object> = ref({
  scrollTrigger: null,
  delay: 0.5,
  duration: 1.5,
  opacity: 0,
  rotateY: 90,
  stagger: 0.5,
  ease: "power3.out",
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(introTitle.value, gsapElementsArr.value, gsapSettings.value)
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <section class="intro">
    <div class="intro__container container">
      <div class="intro__wrapper">
        <h1 ref="introTitle" class="intro__title title">
          {{ IntroItems.Title }}
        </h1>
        <h2 ref="introSubTitle" class="intro__sub-title title">
          {{ IntroItems.SubTitle }}
        </h2>
        <div ref="introButton">
          <Button :button-text="button.News" :class="'intro__button'" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.intro
  position: absolute
  top: clamp(3rem, 10vw, 50rem)
  left: 0
  width: 100%

.intro__container
  position: relative
  display: flex
  flex-flow: column nowrap
  justify-content: center
  align-items: center
  width: 100%
  height: 100vh
  min-height: 31.25rem

.intro__wrapper
  max-width: 805px
  display: flex
  flex-flow: column wrap
  row-gap: 50px
  align-items: center

.intro__title
  font-weight: 600
  font-size: clamp(2.5rem, 2.1rem + 2vw, 4.5rem)
  line-height: 100%
  text-align: center
  color: var(--white)

.intro__sub-title
  font-weight: 400
  font-size: clamp(1.25rem, 1.025rem + 1.13vw, 2.375rem)
  line-height: 120%
  text-align: center
  color: var(--gray)

@media screen and (max-width: 576px)
  .intro__wrapper
    max-width: 320px
    row-gap: 75px
</style>
