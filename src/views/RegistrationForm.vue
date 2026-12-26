<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { useToggleSubmenu, useForm } from "../composables";
import { FormTitle, type UniversalForm } from "../types";
import { UNIVERSAL__FORM } from "../constants/constants";
import ToggleForm from "../components/form/toggle/ToggleForm.vue";
import Form from "../components/form/toggle/form/Form.vue";

const universalForm: Ref<UniversalForm[]> = ref(UNIVERSAL__FORM);

const { getRegistrationFormArr } = useForm();

const { toggleMenu, checkboxState } = useToggleSubmenu();

const registrationForm: ComputedRef<UniversalForm[]> = computed(() => {
  return getRegistrationFormArr(universalForm.value);
});

const title: Ref<string> = ref(FormTitle.Registration);

const requiredFields: Ref<number> = ref(2);
</script>

<template>
  <ToggleForm :toggleMenu :checkboxState :title>
    <template v-slot:form>
      <Form :universalForm="registrationForm" :requiredFields :title />
    </template>
  </ToggleForm>
</template>
