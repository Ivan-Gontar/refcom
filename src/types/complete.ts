export interface CompletedProjects {
  [key: string]: {
    id: number;
    img: string;
    title?: string;
    description?: string;
  }[];
}
