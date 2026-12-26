import { ref } from "vue";
import type { Ref } from "vue";
import { storeToRefs } from "pinia";
import axios from "axios";
import type { AxiosError, AxiosResponse } from "axios";
import { usePopUpStore } from "../stores";
import type { Validation } from "@vuelidate/core";
import { BASE_URL } from "../constants/constants";
import { Error } from "../types";
import type { UniversalForm } from "../types";

export function useFormSubmit() {
  const popUpStore = usePopUpStore();

  const { responsePopUpContent } = storeToRefs(popUpStore);

  const urlPath: Ref = ref(BASE_URL);

  const headers: Ref<object> = ref({
    "Content-Type": "application/json",
  });

  const isLoader: Ref<boolean> = ref(false);

  const onSubmit = async (
    play: Ref,
    formData: UniversalForm[],
    v$: Validation
  ): Promise<void> => {
    const isFormValid = await v$.$validate();

    const api = axios.create({
      baseURL: urlPath.value,
      headers: headers.value,
    });

    api.interceptors.response.use(
      (response): Promise<AxiosResponse> => {
        if (response.status === 200) {
          responsePopUpContent.value = {
            success: {
              title: response.data.title,
              warning: response.data.warning,
            },
          };
        }
        play;
        return Promise.resolve(response);
      },
      (error): Promise<AxiosError> => {
        if (error.response) {
          console.log(error.response.data);
          console.log(error.response.status);
          console.log(error.response.headers);
        } else if (error.request) {
          console.log("Запрос не получен: ", error.request);

          if (error.code === "ERR_NETWORK") {
            responsePopUpContent.value = {
              error: {
                title: Error.Title,
                warning: Error.Warning,
              },
            };
          }
        } else {
          console.error("Ошибка запроса: ", error.message);
        }
        play;
        return Promise.reject(error);
      }
    );

    if (!isFormValid) {
      responsePopUpContent.value = {
        error: {
          title: "Внимание!",
          warning: "Проверьте все поля",
        },
      };
    } else {
      isLoader.value = true;
      api
        .post("/refcom", formData)
        .then((): void => {
          v$.$reset();
        })
        .then((): void => {
          formData.forEach((item: UniversalForm) => {
            item[Object.keys(item)[0]] = "";
          });
        })
        .catch((error): void => {
          console.error("Код ошибки отправки данных: ", error.code);
        })
        .finally((): boolean => (isLoader.value = false));
    }
  };
  return { onSubmit, isLoader };
}
