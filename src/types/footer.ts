export interface FooterItems {
  title: string;
  menuItems: menuItems[];
  copyright: string;
}

export interface menuItems {
  id: number;
  name: string;
  slug?: string;
  routeId?: string;
  anchor?: string;
}
