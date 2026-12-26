<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import { useMarquee } from "../../../composables";
import { MARQUEE_ITEMS } from "../../../constants/constants";
import type { MarqueeItems } from "../../../types";

const { marqueeContainer, marqueeContent } = useMarquee();

const marqueItems: Ref = ref<MarqueeItems>(MARQUEE_ITEMS);
</script>

<template>
  <section class="marquee">
    <div class="marquee-container" ref="marqueeContainer">
      <div class="marquee-content" ref="marqueeContent">
        <slot v-for="item in 4" :key="item">
          <span v-html="marqueItems.exploitation" class="marquee-exploitation"></span>
          <span v-html="marqueItems.automation" class="marquee-automation"></span>
          <span v-html="marqueItems.reliability" class="marquee-reliability"></span>
          <span v-html="marqueItems.support" class="marquee-support"></span>
        </slot>
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.marquee
  position: absolute
  bottom: 0
  left: 0
  right: 0
  overflow: hidden

.marquee-container
  position: relative
  max-height: 100%
  white-space: nowrap
  background: var(--marquee-bg)
  border-top: 1.5px solid var(--marquee-border)
  border-bottom: 1.5px solid var(--marquee-border)

.marquee-content
  width: 100%
  display: inline-block
  white-space: nowrap
  will-change: transform
  padding: 0.5rem 0

span.marquee-exploitation,
span.marquee-automation,
span.marquee-reliability,
span.marquee-support
  display: inline-flex
  align-items: center
  width: 32%
  font-family: var(--font-family)
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.5rem)
  font-weight: 400
  line-height: 100%
  color: var(--white)
  &::before
    padding: 0 2rem

span.marquee-exploitation
  &::before
    content: url('/src/assets/img/png/marquee-icon-exploitation-bg.webp')

span.marquee-automation
  &::before
    content: url('/src/assets/img/png/marquee-icon-automation-bg.webp')

span.marquee-reliability
  &::before
    content: url('/src/assets/img/png/marquee-icon-reliability-bg.webp')

span.marquee-support
  &::before
    content: url('/src/assets/img/png/marquee-icon-support-bg.webp')

@media screen and (max-width: 992px)
  span.marquee-exploitation,
  span.marquee-automation,
  span.marquee-reliability,
  span.marquee-support
    width: 50%

  span.marquee-exploitation
    &::before
      content: url('/src/assets/img/png/marquee-icon-exploitation-sm.webp')

  span.marquee-automation
    &::before
      content: url('/src/assets/img/png/marquee-icon-automation-sm.webp')

  span.marquee-reliability
    &::before
      content: url('/src/assets/img/png/marquee-icon-reliability-sm.webp')

  span.marquee-support
    &::before
      content: url('/src/assets/img/png/marquee-icon-support-sm.webp')

@media screen and (max-width: 576px)
  span.marquee-exploitation,
  span.marquee-automation,
  span.marquee-reliability,
  span.marquee-support
    width: 100%
</style>
