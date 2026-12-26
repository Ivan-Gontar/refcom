export interface SliderImages {
  id: number;
  img: string;
}

export interface SliderSettings {
  carouselSlides: SliderImages[];
  navigation?: boolean;
  pagination?: boolean;
  startAutoPlay?: boolean;
  timeout?: number;
}
