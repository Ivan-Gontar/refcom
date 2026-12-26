<script setup lang="ts">
import type { StatementItem } from "../../../types";

defineProps<{ statementItems: StatementItem[] }>();
</script>

<template>
  <div class="statement__capability">
    <h3 class="statement__capability-title title">
      {{ statementItems[0].capability.title }}
    </h3>
    <img
      :src="statementItems[0].capability.image"
      alt="Capability Background"
      class="statement__capability-img"
    />
  </div>
</template>

<style scoped lang="sass">
.statement__capability
  height: auto

.statement__capability-title
  position: absolute
  top: 40%
  left: 2vmax
  width: 30vw
  font-size: clamp(1.25rem, 0.7rem + 2.75vw, 4rem)
  text-transform: uppercase
  color: var(--light-green)
  z-index: 1

.statement__capability-img
  z-index: 0
  min-height: 15rem
</style>
