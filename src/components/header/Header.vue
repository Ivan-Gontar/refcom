<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Ref, ComputedRef } from "vue";
import { storeToRefs } from "pinia";
import HeaderItems from "./items/HeaderItems.vue";
import { useFooterStore } from "../../stores";
import {
  useHeaderOnScroll,
  useComputedIcon,
  useToggleSubmenu,
  useGsap,
} from "../../composables";

const { isScrolled } = useHeaderOnScroll();

const { checkBreakPoint } = useComputedIcon();

const { checkboxState, toggleMenu } = useToggleSubmenu();

const headerStore = useFooterStore();

const { setFooterPositionInComponent } = storeToRefs(headerStore);

const headerWrapper: Ref = ref(null);

const headerBottomVector: Ref = ref(null);

const gsapElement: ComputedRef = computed((): Ref[] => [
  headerWrapper.value,
  headerBottomVector.value,
]);

const gsapSettings: Ref<object> = ref({
  delay: 0.5,
  duration: 1.5,
  opacity: 0,
  y: -200,
  stagger: 1.5,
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
  <header :class="['header', { active: isScrolled }]">
    <div
      :class="[
        'header__container',
        'container',
        {
          'menu-open': checkboxState && !checkBreakPoint,
          'menu-scroll': isScrolled,
          'scroll-open': checkboxState && !checkBreakPoint,
          'menu-close': !checkboxState,
        },
      ]"
    >
      <div ref="headerWrapper" class="header__wrapper">
        <HeaderItems />
      </div>
    </div>
    <div
      ref="headerBottomVector"
      :class="[
        'header__bottom-vector',
        {
          'header__bottom-vector-none': toggleMenu || !setFooterPositionInComponent,
        },
      ]"
    ></div>
  </header>
</template>

<style scoped lang="sass">
.menu-open,
.menu-scroll
  left: 0
  background: var(--dark-bg-opacity)
  z-index: 1
  & .header__wrapper
    height: auto

.header
  position: absolute
  top: 0
  left: 0
  width: 100%
  height: auto
  z-index: 2

.header.active
  position: sticky

.header__container
  transition: all 0.5s ease-out
  padding-inline: 0

.header__bottom-vector
  position: relative
  width: calc(100% - var(--layout-gutter) - var(--layout-gutter))
  max-width: calc(var(--container-width) - var(--layout-gutter) - var(--layout-gutter))
  height: 1px
  background: var(--white)
  margin: 0 auto

.header__bottom-vector-none
  display: none

.menu-open
  position: absolute
  top: 0

.menu-scroll
  position: fixed
  top: 2%
  right: 0
  max-width: 1855px
  border-radius: 100px
  & .header__wrapper
    padding: 0 var(--layout-gutter)

.scroll-open
  border-radius: 0
  height: auto

.header__wrapper
  height: 12.5rem
  padding: 0 var(--layout-gutter)

@media screen and (max-width: 1400px)
  .header__wrapper
    padding: 1rem var(--layout-gutter)

  .header__bottom-vector
    display: none

  .menu-close .header__wrapper
    height: auto

  .menu-scroll .header__wrapper
    padding: 0 var(--layout-gutter)
</style>
