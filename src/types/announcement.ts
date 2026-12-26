export interface Announcement {
  [key: string]: {
    id: number;
    title: string;
    subTitle?: string;
    adress?: string;
    phone?: string;
    web?: string;
    button?: string | null;
    floatingButton?: string | null;
    link?: string | null;
    image?: string;
    marquee?: string;
  };
}
