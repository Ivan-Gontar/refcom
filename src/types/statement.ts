export interface StatementItem {
  info: {
    adress: {
      title: string;
      subtitle: string;
    };
    contacts: {
      name?: string;
      title: string;
      subtitle: {
        phone: string;
        email: string;
        web: string;
      };
    };
  };
  capability: {
    title: string;
    image: string;
  };
  about: {
    title: string;
    image: string;
    announce: { id: number; title: string; description: string }[];
  };
  competence: {
    name: string;
    title: string;
    cards: {
      id: number;
      name: string;
      image: string;
      title: string;
      description: string;
      items?: {id: number, item: string}[];
    }[];
  };
}
