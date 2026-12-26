export interface Button {
  buttonText: string;
  class?: string;
  id?: string;
}

export enum ButtonText {
  News = "Новости REFCOM",
  Claim = "Оставить заявку",
  Detail = "Узнать подробнее",
  Company = "О компании",
  Login = "Войти",
  Exit = "На главную",
  Send = "Отправить",
}
