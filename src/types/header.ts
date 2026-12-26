const largeLg = "/logo/logo-lg.svg";
const smallLg = "/logo/logo-sm.svg";

export enum MenuIcons {
  LargeLg = largeLg,
  SmallLg = smallLg,
}

export interface MenuItems {
  id: number;
  name: string;
  slug?: string;
  exit?: string;
  icon?: typeof MenuIcons;
  items: MenuSubItem[];
}
[];

export interface MenuSubItem {
  id: number;
  name: string;
  segment?: string;
  anchor?: string;
}

export interface BurgerModelValue {
  modelValue?: boolean;
}

export interface HeaderActiveItem {
  getActiveItem: Function;
  item: MenuItems;
}

export interface ComputedIcon {
  computedIcon?: Function;
  item?: MenuItems;
  logoSmall?: string;
}
