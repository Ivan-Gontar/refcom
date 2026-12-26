<script setup lang="ts"></script>
<template>
  <section class="loader"><span class="loader-balls"></span></section>
</template>
<style scoped lang="sass">
.loader
  position: relative
  overflow: hidden
  
.loader-balls
  position: relative
  width: 10px
  height: 10px
  border-radius: 50%
  display: block
  margin: 0.25rem auto
  position: relative
  color: var(--white)
  left: -100px
  box-sizing: border-box
  animation: shadow-rolling 2s linear infinite

@keyframes shadow-rolling
  0%
    box-shadow: 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0)

  12%
    box-shadow: 100px 0 var(--light-green), 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0)

  25%
    box-shadow: 110px 0 var(--light-green), 100px 0 var(--light-green), 0px 0 rgba(51, 122, 183, 0), 0px 0 rgba(51, 122, 183, 0)

  36%
    box-shadow: 120px 0 var(--light-green), 110px 0 var(--light-green), 100px 0 var(--light-green), 0px 0 rgba(51, 122, 183, 0)

  50%
    box-shadow: 130px 0 var(--light-green), 120px 0 var(--light-green), 110px 0 var(--light-green), 100px 0 var(--light-green)

  62%
    box-shadow: 200px 0 rgba(51, 122, 183, 0), 130px 0 var(--light-green), 120px 0 var(--light-green), 110px 0 var(--light-green)

  75%
    box-shadow: 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0), 130px 0 var(--light-green), 120px 0 var(--light-green)

  87%
    box-shadow: 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0), 130px 0 var(--light-green)

  100%
    box-shadow: 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0), 200px 0 rgba(51, 122, 183, 0)
</style>
