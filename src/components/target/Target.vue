<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import type { TargetCards } from "../../types";
import { TARGET_CARDS } from "../../constants/constants";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";
import TargetCard from "./card/TargetCard.vue";

const block: Ref = ref<string>("target");

const targetCard: Ref<TargetCards<string>[]> = ref(TARGET_CARDS);
</script>
<template>
  <section class="target target-bg">
    <div class="target__container container">
      <div class="target__wrapper">
        <AnnouncementBlock :block />
        <div class="target__cards-wrapper">
          <div class="target__cards">
            <TargetCard :targetCard />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped lang="sass">
.target
  position: relative
  height: auto
  width: 100%

.target__cards-wrapper
  padding: 0 2vmax

.target__cards
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
  gap: clamp(1rem, 4vmin, 3.75rem)
  justify-items: center
</style>
