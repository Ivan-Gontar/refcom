<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import { ButtonText } from "../../types";
import type { SolutionItems } from "../../types";
import { SOLUTION_ITEMS } from "../../constants/constants";
import SolutionGridItem from "./grid/SolutionGridItem.vue";

const solutionItem: Ref = ref(["storage", "repertory"]);

const solutionItems: Ref = ref<SolutionItems>(SOLUTION_ITEMS);

const button: Ref = ref<typeof ButtonText>(ButtonText);
</script>

<template>
  <section class="solution solution-bg">
    <div class="solution__container container">
      <div class="solution__wrapper">
        <SolutionGridItem :button :solutionItem :solutionItems />
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.solution
  position: relative
  height: auto
  width: 100%

.solution-bg
  background: var(--solution-bg)
  border-radius: clamp(0.75rem, 3vmin, 2.5rem)

.solution__container
  padding: clamp(2.5rem, 10vw, 10rem) 2vmax
</style>
