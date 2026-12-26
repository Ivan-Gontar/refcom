<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from "vue";
import type { ComputedRef, Ref } from "vue";
import { ButtonText, RouteName } from "../../types";
import type { Announcement } from "../../types";
import { ANNOUNCEMENT } from "../../constants/constants";
import Button from "../button/Button.vue";
import { useGsap } from "../../composables";

const props = defineProps<{
  block?: string | undefined;
  clientWidth?: number | undefined;
}>();

const announcement: Ref = ref<Announcement>(ANNOUNCEMENT);

const announcementTitle: Ref = ref(null);

const announcementSubTitle: Ref = ref(null);

const announcementSubTitleLink: Ref = ref(null);

const announcementButton: Ref = ref(null);

const announcementImage: Ref = ref(null);

const buttonText: Ref = ref(ButtonText);

const buttonTextVariant: ComputedRef = computed((): string =>
  props.block === "service" ? buttonText.value.Claim : buttonText.value.Detail,
);

const isButton: ComputedRef = computed(() =>
  props.block && announcement.value[props.block].button ? true : false,
);

const isFloatingButton: ComputedRef = computed(() =>
  props.block && announcement.value[props.block].floatingButton ? true : false,
);

const isFloatingWidth: ComputedRef = computed(() =>
  props.clientWidth && props.clientWidth > 576 ? true : false,
);

const isImage: ComputedRef = computed(() =>
  props.block && announcement.value[props.block].image ? true : false,
);

//* Анимированное появление элементов при скролле */

const gsapElementsArr: ComputedRef = computed((): Ref[] => [
  announcementTitle.value,
  announcementSubTitle.value,
  announcementSubTitleLink.value,
  announcementButton.value,
  announcementImage.value,
]);

const gsapSettings: Ref<object> = ref({
  duration: 0.5,
  opacity: 0,
  rotateY: 90,
  stagger: 0.5,
  ease: "power3.out",
});

const { gsap, context, gsapElements } = useGsap();

onMounted(() => {
  context.value = gsap.context(() =>
    gsapElements(
      announcementTitle.value,
      gsapElementsArr.value,
      gsapSettings.value,
    ),
  );
});

onUnmounted(() => context.value.revert());
</script>

<template>
  <section class="announcement announcement-bg">
    <div
      :class="[
        'announcement__container',
        'container',
        { 'announcement__container-why': block === 'why' },
      ]"
    >
      <div
        v-for="key in Object.keys(announcement)"
        :class="[
          'announcement__wrapper',
          { 'announcement__wrapper-why': block === 'why' },
        ]"
        :key="key"
      >
        <h1
          ref="announcementTitle"
          v-if="key === block"
          :class="[
            'announcement__title',
            'title',
            {
              'announcement__title-sm': buttonTextVariant || block === 'target',
            },
          ]"
        >
          {{ announcement[key].title }}
        </h1>
        <div
          v-if="key === block && key !== 'why'"
          class="announcement__sub-title-wrap"
        >
          <h2 ref="announcementSubTitle" class="announcement__sub-title title">
            {{ announcement[key].subTitle }}
            <a
              v-if="announcement[key].adress"
              class="announcement__adress title"
            >
              {{ announcement[key].adress }}
            </a>
            <a
              v-if="announcement[key].phone"
              href="tel:+78003003817"
              class="announcement__adress title"
            >
              {{ announcement[key].phone }}
            </a>
            <a
              v-if="announcement[key].web"
              :href="`https://${announcement[key].web}/`"
              class="announcement__adress title"
            >
              {{ announcement[key].web }}
            </a>
          </h2>
          <h3
            ref="announcementSubTitleLink"
            class="announcement__sub-title-link sub-title-link title"
          >
            <router-link
              v-if="!isButton && !isFloatingButton && block !== 'target'"
              :to="{
                name: RouteName.Statement,
                params: { id: key },
                hash: '#competence',
              }"
            >
              {{ buttonText.Detail }}
            </router-link>
          </h3>
          <div ref="announcementButton">
            <Button
              v-if="
                isButton ||
                (isFloatingButton && isFloatingWidth && block !== 'partners')
              "
              :button-text="buttonTextVariant"
              :class="'announcement__button'"
              :id="key"
            />
          </div>
        </div>
        <img
          v-if="key === block"
          :src="announcement[key]?.image"
          :class="{ 'announcement__void-image': !isImage }"
          ref="announcementImage"
          alt="Cooling Fans"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="sass">
.announcement__title,
.announcement__sub-title
  font-weight: 400
  max-width: 450px

.announcement__sub-title,
.announcement__sub-title-link
  font-size: clamp(16px, 1.25vw, 24px)
  line-height: 100%

.announcement__sub-title::before,
.announcement__sub-title::after
  content: ''
  position: relative
  display: block
  width: 16px
  height: 16px

.announcement__adress,
.announcement__adress a
  color: var(--light-green)
  margin-top: 10px
  font-size: clamp(14px, 1.25vw, 20px)
  font-weight: 400

.announcement
  position: relative
  width: 100%
  height: auto

.announcement-bg::before
  content: ''
  position: absolute
  top: 0
  left: 0
  width: 100%
  height: 100%
  backdrop-filter: blur(2.5px)
  background-color: rgba(38, 38, 38, 0)

.announcement__container
  position: relative
  padding: clamp(2.5rem, 10vw, 10rem) 2vmax

.announcement__container-why
  padding: 0

.announcement__wrapper
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
  justify-content: center
  gap: 3vmax

.announcement__wrapper-why
  padding-top: 0.75vmax

.announcement__title
  max-width: clamp(13.688rem, 40vw, 25.625rem)
  font-size: clamp(24px, 5vmin, 48px)
  line-height: 120%
  color: var(--white)

.announcement__title-sm
  font-size: clamp(24px, 4vmin, 38px)
  word-break: break-word

.announcement__sub-title-wrap
  display: flex
  flex-flow: column wrap
  gap: 3vmax

.announcement__sub-title
  color: var(--gray)
  text-align: left
  &::before
    left: calc(0% - 5px)
    background: url('/src/assets/img/png/left-top-corner.webp')
  &::after
    left: calc(100% - 15px)
    background: url('/src/assets/img/png/right-bottom-corner.webp')

.announcement__sub-title-link
  & > a
    font-weight: 500
    color: var(--light-green)
  & > a::after
    content: ''
    position: relative
    display: inline-block
    margin-left: 45px
    width: clamp(1rem, 0.5rem + 1vw, 1.5rem)
    height: clamp(1rem, 0.5rem + 1vw, 1.5rem)
    background: url('/src/assets/img/svg/pointer-arrow-45-deg-lg.svg') left bottom no-repeat

.sub-title-link
  & > a
    user-select: none
    &:hover
      text-decoration: underline
      text-underline-offset: 0.5rem

.announcement__button
  align-self: baseline

.announcement__void-image
  visibility: hidden

@media screen and (max-width: 1400px)
  .announcement__sub-title-link
    & > a::after
      content: ''
      background: url('/src/assets/img/svg/pointer-arrow-45-deg-sm.svg') left bottom no-repeat

@media screen and (max-width: 576px)
  .announcement__button
    align-self: center
</style>
