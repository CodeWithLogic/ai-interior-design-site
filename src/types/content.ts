export type PortfolioCategory =
  | "Residences"
  | "Apartments"
  | "Villas"
  | "Hospitality";

export type PortfolioAspect = "portrait" | "landscape" | "square";

export type PortfolioProject = {
  id: string;
  title: string;
  location: string;
  category: PortfolioCategory;
  year: string;
  image: string;
  alt: string;
  description: string;
  aspect: PortfolioAspect;
};

export type Service = {
  title: string;
  summary: string;
  icon: "home" | "hammer" | "sparkles" | "building";
  deliverables: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  image: string;
  paragraphs: string[];
};

export type QuizOption = {
  id: string;
  label: string;
  value: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
};
