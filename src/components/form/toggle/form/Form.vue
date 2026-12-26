<script lang="ts">
import { mask } from "vue-the-mask";
export default {
  directives: { mask },
};
</script>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Ref, ComputedRef, PropType } from "vue";
import useVuelidate from "@vuelidate/core";
import type { Validation } from "@vuelidate/core";
import { helpers } from "@vuelidate/validators";
import { storeToRefs } from "pinia";
import {
  useFormSubmit,
  useGsapPopUp,
  useFormValidate,
} from "../../../../composables";
import { usePopUpStore } from "../../../../stores";
import { FormTitle, ButtonText } from "../../../../types";
import type { UniversalForm } from "../../../../types";
import Button from "../../../../components/button/Button.vue";
import PopUp from "../../../popup/PopUp.vue";
import LoaderBalls from "../../../loader/balls/LoaderBalls.vue";

const props = defineProps({
  universalForm: {
    type: Array as PropType<UniversalForm[]>,
    required: true,
  },
  requiredFields: {
    type: Number,
    required: false,
    default: 0,
  },
  title: {
    type: String,
    required: false,
  },
});

const { onSubmit, isLoader } = useFormSubmit();

const { gsapPopUp, play, timeline } = useGsapPopUp();

const usePopUp = usePopUpStore();

const { popUp, responsePopUpContent } = storeToRefs(usePopUp);

const gsapPopUpSettings: Ref<object> = ref({
  y: "100%",
  duration: 1.5,
  delay: 0.5,
  autoAlpha: 1,
  zIndex: 1,
  ease: "power4.out",
  onComplete: (): void => timeline?.value.reverse(),
});

onMounted((): void => gsapPopUp(popUp.value, gsapPopUpSettings.value));

// * Vuelidate */
const {
  validateEmail,
  validatePassword,
  validateName,
  validateOrganization,
  validatePosition,
  validatePhone,
  validateTextArea,
  fieldObject,
  fieldKey,
  fieldInputType,
} = useFormValidate();

const form: ComputedRef = computed(() => {
  return { fields: props.universalForm };
});

const rules: ComputedRef = computed((): object => ({
  fields: {
    $each: helpers.forEach({
      emailField: validateEmail.value(form.value.fields),
      passwordField: validatePassword.value(form.value.fields),
      nameField: validateName.value(form.value.fields),
      organizationField: validateOrganization.value(form.value.fields),
      positionField: validatePosition.value(form.value.fields),
      phoneField: validatePhone.value(form.value.fields),
      textAreaField: validateTextArea.value,
    }),
  },
}));

const v$: Ref<Validation> = ref(useVuelidate(rules, form));

const labelOnInput: Ref = ref(false);

onUnmounted((): void =>
  form.value.fields.forEach((el: UniversalForm, idx: number): void => {
    el[fieldKey.value(v$.value, idx)] = "";
  })
);

// * Custom mask options */

const customMaskOptions: Ref = ref({
  mask: "LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL", // 64 characters length
  tokens: {
    L: { pattern: /[\w\W]/ }, // any characters regex
  },
});

// * Loader functionality */

const toggleLoader: ComputedRef<string> = computed((): string => {
  if (isLoader.value) {
    return "";
  } else {
    return props.title === FormTitle.Registration
      ? ButtonText.Login
      : ButtonText.Send;
  }
});
</script>

<template>
  <div class="universal__form">
    <form method="post" class="form">
      <div
        v-for="(item, index) in form.fields"
        :key="item.id"
        class="input-group"
      >
        <label
          :id="item.name"
          :for="`input-${item.name}`"
          :class="[
            'form-label',
            'form-label-leave-active',
            { 'form-label-arrow': Number(index) <= requiredFields - 1 },

            { 'form-label-enter-active': labelOnInput },
          ]"
          >{{ item.label }}</label
        >
        <input
          v-mask="
            fieldKey(v$, index) === 'phoneField'
              ? '+7 (###) ###-##-##'
              : customMaskOptions
          "
          v-model="fieldObject(v$, index)[fieldKey(v$, index)]"
          :type="fieldInputType(v$, index)"
          :id="`input-${item.name}`"
          :name="item.name"
          :required="Number(index) <= requiredFields - 1"
          autocomplete="on"
          class="form-input"
          @focus="labelOnInput = true"
          @blur="
            v$.fields.$touch();
            v$.$invalid ? (labelOnInput = true) : (labelOnInput = false);
          "
        />
        <div class="form-input-error__wrapper">
          <transition-group>
            <p
              v-if="v$.fields.$dirty"
              v-for="error in v$.fields.$each.$response.$errors[index][
                fieldKey(v$, index)
              ]"
              :key="error.$uid"
              class="form-input-error title"
            >
              {{ error?.$message }}
            </p>
          </transition-group>
        </div>
      </div>
      <Button
        @click.prevent="
          title === FormTitle.Claim ? onSubmit(play, universalForm, v$) : null
        "
        :buttonText="toggleLoader"
        :class="'form-button'"
        ><template v-slot:loader-balls>
          <LoaderBalls v-if="isLoader" /></template
      ></Button>
    </form>
    <PopUp :responsePopUpContent />
  </div>
</template>

<style scoped lang="sass">
.universal__form
  position: relative
  width: 100%
  max-width: 37.5rem
  height: auto
  border-radius: 5.56px
  padding: 2.813rem 3.125rem
  background: var(--dark-green)
  justify-self: flex-end
  z-index: 1

.form
  display: flex
  flex-flow: column nowrap
  gap: 3rem

.form-label,
.form-input
  font-family: var(--font-family)
  font-weight: 400
  font-size: clamp(0.75rem, 0.662rem + 0.44vw, 1.188rem)
  line-height: 100%
  color: var(--gray)

.form-input
  width: 100%
  border: none
  height: 2rem
  border-bottom: 1px solid var(--white)
  outline: none
  background: var(--dark-green)
  text-align: center

.form-label
  top: 0
  cursor: text

.form-label-enter-active
  top: -35%

.form-label-arrow::after
  content: '*'
  position: relative
  left: 0.25rem
  color: var(--label-red-arrow)

.form-input-error__wrapper
  width: 100%
  height: clamp(0.75rem, 0.7rem + 0.25vw, 1rem)

.form-input-error
  font-size: clamp(0.75rem, 0.7rem + 0.25vw, 1rem)
  color: var(--label-red-arrow)

.input-group
  position: relative

.form-label
  position: absolute

.form-button__wrapper
  position: relative

.form-button
  display: block
  width: 70%
  margin: 0 auto
  padding: clamp(0.5rem, 0.75vw, 0.75rem)
  font-size: clamp(0.75rem, 0.65rem + 0.5vw, 1.25rem)
  text-align: center
</style>
