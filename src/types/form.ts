export enum FormTitle {
  Registration = "Регистрация",
  Claim = "Заполните форму",
}

export interface UniversalForm {
  [key: string]: string;
  label: string;
  name: string;
}

export interface ToggleFormProps {
  toggleMenu?: number | null;
  checkboxState?: boolean | undefined;
  title?: string;
}

export interface FormFields {
  fields: UniversalForm[];
}
