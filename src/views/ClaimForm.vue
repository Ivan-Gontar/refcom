<script setup lang="ts">
import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import { useToggleSubmenu, useForm } from "../composables";
import { FormTitle, type UniversalForm } from "../types";
import { UNIVERSAL__FORM } from "../constants/constants";
import ToggleForm from "../components/form/toggle/ToggleForm.vue";
import Form from "../components/form/toggle/form/Form.vue";

const universalForm: Ref<UniversalForm[]> =
  ref(UNIVERSAL__FORM);

const { getClaimFormArr } = useForm();

const { toggleMenu, checkboxState } = useToggleSubmenu();

const claimForm: ComputedRef<UniversalForm[]> = computed(
  () => {
    return getClaimFormArr(universalForm.value);
  }
);

const title: Ref<string> = ref(FormTitle.Claim);

const requiredFields: Ref<number> = ref(2);
</script>

<template>
  <ToggleForm :toggleMenu :checkboxState :title>
    <template v-slot:form>
      <Form :universalForm="claimForm" :requiredFields :title />
    </template>
  </ToggleForm>
</template>
