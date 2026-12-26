<script setup lang="ts">
import { ref } from "vue";
import type { Ref } from "vue";
import { useComputedIcon } from "../../composables";
import AnnouncementBlock from "../announcement/AnnouncementBlock.vue";

const { clientWidth } = useComputedIcon();

const block: Ref = ref<string>("partners");
</script>

<template>
  <AnnouncementBlock :block :clientWidth />
</template>
