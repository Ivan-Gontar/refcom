<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";
import { useComputedIcon } from "../../composables";

const { clientWidth } = useComputedIcon();

const block: Ref = ref<string>("about");
</script>

<template>
  <AnnouncementBlock :block :clientWidth />
</template>
