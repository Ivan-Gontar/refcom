export interface ResponsePopUpContent {
  [key: string]: {
    title: string;
    warning: string;
  };
}

export enum Error {
  Title = "Ошибка",
  Warning = "Повторите отправку формы позднее",
}
