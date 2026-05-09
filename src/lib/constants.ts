import type {
  BlogPost,
  PortfolioCategory,
  PortfolioProject,
  QuizQuestion,
  Service,
  Testimonial,
} from "@/types/content";

export const COLORS = {
  background: "#F7F3EE",
  foreground: "#111111",
  accent: "#A67C52",
  muted: "#D8CBBE",
} as const;

export const COMPANY = {
  name: "Faiz Interior Studio",
  shortName: "Faiz Studio",
  tagline: "Luxury interiors shaped by craft, comfort, and intelligent planning.",
  phoneDisplay: "+91 70041 15575",
  whatsappNumber: "917004115575",
  email: "hello@faizinteriorstudio.com",
  location: "Pune, Maharashtra",
  serviceArea: "All area in Pune and remote concept design",
  address: "Meeta Nagar, Pune, Maharashtra 411048",
} as const;

export const WHATSAPP_MESSAGE =
  "Hello Faiz Interior Studio, I would like to book a luxury interior design consultation.";

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const NAV_LINKS = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Style Quiz", href: "/quiz" },
  { label: "Journal", href: "/blog" },
] as const;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=80";

export const HERO_STATS = [
  { value: "12+", label: "Years of studio craft" },
  { value: "180+", label: "Homes planned and styled" },
  { value: "4.9/5", label: "Client experience rating" },
] as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Residences",
  "Apartments",
  "Villas",
  "Hospitality",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "calm-residence",
    title: "Calm Residence",
    location: "Pune",
    category: "Residences",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=80",
    alt: "Warm luxury living room with marble, linen sofa, and sculptural lighting",
    description:
      "A serene family residence layered with Italian marble, muted oak, and soft gold lighting.",
    aspect: "portrait",
  },
  {
    id: "altitude-apartment",
    title: "Altitude Apartment",
    location: "Pune",
    category: "Apartments",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    alt: "Minimal apartment lounge with neutral palette and city-facing windows",
    description:
      "A compact apartment transformed with storage-led planning, warm stone, and quiet contrast.",
    aspect: "landscape",
  },
  {
    id: "sienna-villa",
    title: "Sienna Villa",
    location: "Pune",
    category: "Villas",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    alt: "Luxury villa lounge with curved sofa, timber details, and large artwork",
    description:
      "A villa interior built around sculptural furniture, custom millwork, and art-grade lighting.",
    aspect: "square",
  },
  {
    id: "shobha-ivory",
    title: "Shobha Ivory",
    location: "Pune",
    category: "Hospitality",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    alt: "Boutique hotel suite with layered bedding, wood wall panels, and ambient lighting",
    description:
      "A boutique suite concept balancing premium guest comfort with efficient operations.",
    aspect: "portrait",
  },
  {
    id: "noir-kitchen",
    title: "Noir Kitchen",
    location: "Pune",
    category: "Apartments",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
    alt: "Elegant kitchen with dark cabinetry, brass accents, and marble island",
    description:
      "A kitchen renovation with durable surfaces, concealed storage, and high-contrast detailing.",
    aspect: "landscape",
  },
  {
    id: "ivory-primary-suite",
    title: "Ivory Primary Suite",
    location: "Pune",
    category: "Residences",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80",
    alt: "Luxury bedroom in ivory and beige with upholstered headboard and pendant lighting",
    description:
      "A restful primary suite with acoustic softness, layered texture, and hotel-level detailing.",
    aspect: "square",
  },
];

export const SERVICES: Service[] = [
  {
    title: "Full Home Interiors",
    summary:
      "End-to-end design, drawings, material direction, vendor coordination, and styling.",
    icon: "home",
    deliverables: ["Space planning", "3D visualization", "Execution guidance"],
  },
  {
    title: "Luxury Renovations",
    summary:
      "Focused upgrades for kitchens, bedrooms, lounges, and high-impact living spaces.",
    icon: "hammer",
    deliverables: ["Site audit", "Material palette", "Budget roadmap"],
  },
  {
    title: "AI Style Direction",
    summary:
      "Personalized style intelligence that converts taste, lifestyle, and constraints into a design brief.",
    icon: "sparkles",
    deliverables: ["Style quiz", "Moodboard prompt", "Recommendation report"],
  },
  {
    title: "Commercial Concepts",
    summary:
      "Boutique hospitality, studio, and office interiors designed for premium first impressions.",
    icon: "building",
    deliverables: ["Brand atmosphere", "Layout strategy", "Lighting concept"],
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    text: "We map your lifestyle, site conditions, timeline, and investment range.",
  },
  {
    title: "Concept",
    text: "You receive a refined design direction with materials, forms, lighting, and AI-assisted references.",
  },
  {
    title: "Detailing",
    text: "Layouts, furniture plans, custom joinery, and procurement notes turn the idea into a buildable plan.",
  },
  {
    title: "Delivery",
    text: "We coordinate execution checkpoints and final styling so the finished home feels complete.",
  },
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ananya S.",
    role: "Villa owner, Pune",
    quote:
      "The studio understood how to make our home feel calm without making it plain. Every room now has a sense of occasion.",
    rating: 5,
  },
  {
    name: "Rohit M.",
    role: "Apartment renovation, Pune",
    quote:
      "Their planning saved us from expensive mistakes. The storage, lighting, and material choices still feel premium months later.",
    rating: 5,
  },
  {
    name: "Meera K.",
    role: "Boutique suite concept",
    quote:
      "They balanced beauty with operations. The guest suite looks refined and is easy for our team to maintain.",
    rating: 5,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "luxury-interior-design-pune-guide",
    title: "A Practical Guide to Luxury Interior Design in Pune",
    excerpt:
      "How to plan a premium home interior with climate, craftsmanship, and long-term maintenance in mind.",
    category: "Local SEO",
    readTime: "6 min read",
    publishedAt: "2026-04-18",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
    paragraphs: [
      "Luxury interior design in Pune works best when it respects the city's climate, family living patterns, and local execution ecosystem.",
      "Before choosing finishes, start with circulation, storage, lighting temperature, and ventilation. These choices decide whether a home feels premium every day, not only in photographs.",
      "A refined palette of stone, veneer, linen, and warm metal can make a space feel expensive without visual clutter.",
    ],
  },
  {
    slug: "ai-style-quiz-for-home-interiors",
    title: "How an AI Style Quiz Improves Your Interior Design Brief",
    excerpt:
      "A style quiz can reveal patterns in taste, budget priorities, and lifestyle needs before the first consultation.",
    category: "AI Design",
    readTime: "5 min read",
    publishedAt: "2026-03-22",
    image:
      "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&w=1400&q=80",
    paragraphs: [
      "AI works best as a design assistant, not a replacement for an experienced interior designer.",
      "A good quiz captures mood, materials, routines, entertaining habits, and practical constraints. The result is a sharper first meeting.",
      "When combined with site measurements and a professional eye, AI recommendations can speed up concept exploration while keeping the final design personal.",
    ],
  },
  {
    slug: "minimal-luxury-living-room-ideas",
    title: "Minimal Luxury Living Room Ideas That Age Well",
    excerpt:
      "The strongest premium living rooms use restraint, proportion, lighting, and texture instead of decoration overload.",
    category: "Design Notes",
    readTime: "4 min read",
    publishedAt: "2026-02-14",
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80",
    paragraphs: [
      "Minimal luxury is not emptiness. It is a clear hierarchy of forms, materials, and light.",
      "Start with one dominant texture, one supporting texture, and one accent metal. This keeps the room composed while leaving room for personality.",
      "The most overlooked upgrade is lighting control. Layer ambient, task, and accent lighting so the room can shift from day to evening without harsh contrast.",
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "mood",
    question: "Which atmosphere should your home create first?",
    options: [
      { id: "calm", label: "Calm retreat", value: "serene minimal luxury" },
      { id: "dramatic", label: "Cinematic drama", value: "bold contemporary luxury" },
      { id: "heritage", label: "Heritage warmth", value: "modern classic elegance" },
    ],
  },
  {
    id: "materials",
    question: "Which material story feels closest to you?",
    options: [
      { id: "stone", label: "Marble and linen", value: "natural stone and soft textiles" },
      { id: "wood", label: "Oak and brass", value: "warm wood and metal accents" },
      { id: "monochrome", label: "Black and ivory", value: "high contrast monochrome" },
    ],
  },
  {
    id: "space",
    question: "Where should the design have the strongest impact?",
    options: [
      { id: "living", label: "Living and dining", value: "social spaces" },
      { id: "bedroom", label: "Primary suite", value: "private retreat" },
      { id: "full-home", label: "Entire home", value: "complete residence" },
    ],
  },
  {
    id: "timeline",
    question: "What planning pace feels realistic?",
    options: [
      { id: "fast", label: "4 to 8 weeks", value: "focused design sprint" },
      { id: "balanced", label: "2 to 4 months", value: "balanced planning and execution" },
      { id: "phased", label: "Phased rollout", value: "multi-phase transformation" },
    ],
  },
];
