<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { useRouter } from "vue-router";
import { useStatement } from "../../composables";
import { ButtonText, RoutePath } from "../../types";
import type { Button } from "../../types";

const props = defineProps<Button>();

const router = useRouter();

const { competence } = useStatement();

const button: Ref = ref(ButtonText);

const toggleButton: ComputedRef = computed((): void => {
  switch (props.buttonText) {
    case button.value.Detail:
      router.push({
        path: `${RoutePath.Statement}${
          props.id ? encodeURIComponent(props.id as string) : competence.value
        }`,
        hash: `#${competence.value}`,
      });
      break;
    case button.value.News:
      router.push({
        path: `${RoutePath.Media}`,
      });
      break;
    case button.value.Claim:
      router.push({
        path: `${RoutePath.Claim}`,
      });
      break;
    default:
      router.push({});
  }
});
</script>

<template>
  <a @click.prevent="toggleButton" :class="['button', props.class]"
    >{{ props.buttonText }}<slot name="loader-balls"></slot
  ></a>
</template>

<style scoped lang="sass">
.button
  display: inline-block
  font-family: var(--font-family)
  font-size: clamp(1rem, 0.9rem + 0.5vw, 1.5rem)
  padding: clamp(1rem, 1.5vmin, 2rem) clamp(1.5rem, 4.5vmin, 3rem)
  border: none
  color: var(--white)
  background: var(--button-color)
  text-decoration: none
  white-space: nowrap
  user-select: none
  cursor: pointer
  &:hover,
  &:focus
    background: #00755f
  &:active
    transform: scale(1.005)
</style>
