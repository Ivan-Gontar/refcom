<script setup lang="ts">
defineProps({
  refcomTitle: {
    type: String,
    required: false,
  },
  mapCardsElement: {
    type: Object,
    required: false,
  },
});
</script>

<template>
  <div class="card-popup-title__wrapper">
    <h1 class="card-popup-title title">
      {{ refcomTitle }}
    </h1>
    <div>
      <h1 class="card-popup-item__title card-popup-title title">
        {{ mapCardsElement?.title.toUpperCase() }}
      </h1>
      <ul class="card-popup-items">
        <li class="card-popup-item" v-for="card in mapCardsElement?.items" :key="card.id">
          <div class="card-popup-item__wrapper">
            <label class="card-popup-item-link-label" for="cardItem"
              >{{ card.id }}.</label
            >
            <a id="cardItem" class="card-popup-item-link">{{ card.item }}</a>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="sass">
.card-popup-title__wrapper
  display: flex
  flex-flow: row wrap
  gap: 3rem

.card-popup-title
  font-size: clamp(1rem, 0.8rem + 1vw, 2rem)

.card-popup-item__title
  padding-bottom: 1.5rem

.card-popup-item__wrapper
  display: flex
  flex-flow: row nowrap

.card-popup-title,
.card-popup-item-link,
.card-popup-item-link-label
  font-family: var(--third-family)
  color: var(--gray)

.card-popup-item
  padding-bottom: 1rem

.card-popup-item-link-label
  margin-right: 0.75rem

.card-popup-item,
.card-popup-item-link
  list-style: none

.card-popup-item-link,
.card-popup-item-link-label
  font-size: clamp(0.75rem, 0.55rem + 1vw, 1.75rem)
  font-weight: 600
  text-decoration: none
</style>
