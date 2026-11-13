export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  services: string[];
  images: string[];
  videos?: string[];
};

export type ServiceItem = {
  title: string;
  description: string;
  image: string;
  icon: string;
};

export type HeroSlide = {
  type: "image" | "video";
  src: string;
  eyebrow: string;
  title: React.ReactNode;
  copy: string;
};
