<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useFooterStore } from "../stores";
import { RouteName } from "../types";
import itCompany from "../assets/img/jpg/it-company-lg.webp";
import registrationBg from "../assets/img/png/registration-page-bg-lg.webp";
import Header from "./header/Header.vue";
import Footer from "./footer/Footer.vue";

const headerStore = useFooterStore();
const { setFooterPositionInComponent } = storeToRefs(headerStore);
</script>

<template>
  <router-view v-slot="{ Component, route }">
    <main class="main main-bg">
      <img
        :src="!route.name || route.name === RouteName.Home ? itCompany : registrationBg"
        alt="Background Image"
        :class="[
          'main-img',
          {
            'main-img-routes': route.name === RouteName.Registration,
            'main-img-statement': route.name === RouteName.Statement,
          },
        ]"
      />
      <Header />
      <transition name="fade" mode="out-in">
        <div :key="route.name" class="component-wrapper">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </div>
      </transition>
      <Footer v-if="setFooterPositionInComponent" />
    </main>
  </router-view>
</template>

<style scoped lang="sass">
.main
  position: relative
  top: 0
  left: 0
  width: 100%
  height: 100%

.main-bg
  background: var(--dark-bg)

.main-img
  filter: brightness(40%)
  opacity: 0.6
  width: 100%
  min-height: 100vh
  border-radius: 0 0 2vmax 2vmax
  border-bottom: 1px solid var(--dark-green)
  object-fit: cover

.main-img-routes
  min-height: inherit
  height: 62.5rem

.main-img-statement
  max-height: 25vh
  min-height: inherit

.component-wrapper > *
  z-index: 1

.fade-enter-active,
.fade-leave-active
  transition: opacity 0.5s ease

.fade-enter-from,
.fade-leave-to
  opacity: 0
</style>
