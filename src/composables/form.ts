import { reactive, computed } from "vue";
import type { Reactive, ComputedRef } from "vue";
import type { Validation } from "@vuelidate/core";
import { helpers, required, email, minLength } from "@vuelidate/validators";
import type { UniversalForm } from "../types";

export function useForm() {
  // * Функция оставляющая в форме только поля "name", "phone", "email" */
  // * для форм заявки и обратной связи */
  const getClaimFormArr = (formArr: UniversalForm[]) => {
    // * Фильтрация общего массива чтобы оставить только поля "name", "phone", "email", "textarea" */
    let arr = formArr.filter((obj: UniversalForm) =>
      Object.values(obj).some(
        (el) =>
          el === "name" || el === "phone" || el === "textarea"
      )
    );
    // * Деструктуризация общего массива, чтобы поля шли в последовательности "name", "phone", "email", "textarea" */
    // [arr[0], arr[2]] = [arr[2], arr[0]];
    // [arr[0], arr[1]] = [arr[1], arr[0]];
    return arr;
  };

  const getRegistrationFormArr = (formArr: UniversalForm[]) => {
    // * Фильтрация общего массива чтобы исключить поле "textarea" */
    let arr = formArr.filter((obj: UniversalForm) =>
      Object.values(obj).every((el) => el !== "textarea")
    );
    return arr;
  };
  return { getClaimFormArr, getRegistrationFormArr };
}

export function useFormValidate() {
  const requiredField: Reactive<object> = reactive({
    required: helpers.withMessage("Обязательное поле", required),
  });

  const emailField: Reactive<object> = reactive({
    email: helpers.withMessage("Некорректный email", email),
  });

  const minLengthField: Reactive<object> = reactive({
    minLength: helpers.withMessage(
      "Поле должно содержать не менее 2 символов",
      minLength(2)
    ),
  });

  const minLengthPhone: Reactive<object> = reactive({
    minLength: helpers.withMessage("Неполный номер", minLength(18)),
  });

  const containsPasswordRequirement: Reactive<object> = reactive({
    password: helpers.withMessage(
      "Пароль должен содержать заглавные и строчные латинские буквы, цифры и специальные символы !@#$%^&*",
      (value: string): boolean =>
        /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/.test(value)
    ),
  });

  const validateEmail: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...emailField,
            ...requiredField,
          };
        } else {
          return { ...emailField };
        }
      }
  );

  const validatePassword: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...containsPasswordRequirement,
          };
        } else {
          return {};
        }
      }
  );

  const validateName: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...minLengthField,
          };
        } else {
          return { ...requiredField, ...minLengthField };
        }
      }
  );

  const validateOrganization: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...minLengthField,
          };
        } else {
          return {};
        }
      }
  );

  const validatePosition: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...minLengthField,
          };
        } else {
          return {};
        }
      }
  );

  const validatePhone: ComputedRef = computed(
    () =>
      (form: UniversalForm[]): Reactive<object> => {
        if (form.length > 4) {
          return {
            ...minLengthPhone,
          };
        } else {
          return { ...requiredField, ...minLengthPhone };
        }
      }
  );

  const validateTextArea: ComputedRef = computed(() => {
    return {
      ...minLengthField,
    };
  });

  const fieldObject: ComputedRef = computed(
    () =>
      (vm: Validation, index: number): Validation => {
        return vm.fields.$model[index];
      }
  );

  const fieldKey: ComputedRef = computed(
    () =>
      (vm: Validation, index: number): string => {
        return Object.keys(fieldObject.value(vm, index))[0];
      }
  );

  const fieldInputType: ComputedRef = computed(
    () =>
      (vm: Validation, index: number): string => {
        if (fieldKey.value(vm, index) === "phoneField") {
          return "tel";
        } else if (fieldKey.value(vm, index) === "passwordField") {
          return "password";
        } else {
          return "text";
        }
      }
  );

  return {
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
  };
}
