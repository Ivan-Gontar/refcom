<script setup lang="ts"></script>

<template>
  <section class="not-found">
    <div class="not-found__wrapper">
      <h1 class="not-found-title title">404 Page Not Found</h1>
      <p class="not-found-text title">Страница не существует</p>
      <router-link to="/" class="not-found-link title">На главную</router-link>
    </div>
  </section>
</template>

<style scoped lang="sass">
.not-found
  position: absolute
  top: 50%
  left: 50%
  transform: translate(-50%, -50%)

.not-found__wrapper
  position: relative
  display: flex
  flex-flow: column nowrap
  gap: 1rem

.not-found-title,
.not-found-text,
.not-found-link
  font-family: var(--third-family)
  font-weight: 400

.not-found-title,
.not-found-text
  color: var(--white)

.not-found-text,
.not-found-link
  font-size: clamp(0.75rem, 0.5rem + 1.25vw, 2rem)

.not-found-title
  font-size: clamp(1rem, 0.6rem + 2vw, 3rem)

.not-found-link
  color: var(--light-green)
  text-underline-offset: 0.5rem
  &:hover
    text-decoration: underline
</style>
