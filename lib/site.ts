/**
 * PLUS PRODUCTION — site content
 *
 * Edit this file to update the studio details, services, packages,
 * portfolio, and partners. Empty email, website, and social links
 * are hidden until a real URL is added. Do not invent clients,
 * reviews, or statistics here.
 *
 * Portfolio titles are neutral archive labels. Replace them when a
 * project name is confirmed. Source filenames are kept so the
 * original files stay traceable.
 */

export const site = {
  name: "PLUS PRODUCTION",
  slogan: "We Create Stories That Build Brands.",
  positioning: "Premium Social Media & Video Production Agency.",
  description:
    "PLUS PRODUCTION is a premium creative agency in Addis Ababa delivering video production, photography, branding, and social media marketing.",
  location: "Addis Ababa, Ethiopia",
  phoneDisplay: "+251 97 345 9123",
  phoneTel: "+251973459123",
  whatsapp: "https://wa.me/251973459123",
  /** Set when the live domain exists, e.g. "https://plusproduction.et" */
  url: "",
  /** Leave blank until a real address exists. Blank values are not shown. */
  email: "",
  /** Leave blank until a real URL exists. Blank values are not shown. */
  website: "",
  socials: [
    { name: "Instagram", href: "" },
    { name: "TikTok", href: "" },
    { name: "Facebook", href: "" },
    { name: "Telegram", href: "" },
  ] as { name: string; href: string }[],
};

export const ceo = {
  /** Edit the display name here. Surname is intentionally unset. */
  name: "Dagi",
  role: "CEO",
  image: "/media/ceo.png",
  imageAlt: "Studio portrait of Dagi, CEO of PLUS PRODUCTION.",
  source: "dagi ceo.PNG",
} as const;

export const aboutCopy = [
  "PLUS PRODUCTION is a premium creative agency delivering world-class video production, photography, branding, and social media marketing solutions.",
  "We help businesses create powerful visual content that increases brand awareness, customer engagement, and sales.",
] as const;

export const vision =
  "To become a leading creative production agency recognized for transforming brands through innovative storytelling and exceptional visual experiences.";

export const mission =
  "To empower businesses with strategic, creative, and high-quality media production that strengthens their identity and drives measurable growth.";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Optional archive still. Only set when the picture honestly relates to the service. */
  still?: { src: string; alt: string };
};

export const services: Service[] = [
  {
    id: "commercial-video",
    title: "Commercial Video Production",
    summary:
      "Campaign films shaped for broadcast, digital, and brand platforms, from the first concept through the final grade.",
  },
  {
    id: "corporate-films",
    title: "Corporate Films",
    summary:
      "Clear, confident films for companies: brand stories, profile pieces, and internal communications.",
  },
  {
    id: "tv-commercials",
    title: "TV Commercials",
    summary:
      "Spots built for television and connected screens, with disciplined production and finishing.",
  },
  {
    id: "photography",
    title: "Photography",
    summary:
      "Studio and location photography for campaigns, portraits, and brand imagery.",
    still: {
      src: "/media/fashion-01.jpg",
      alt: "Studio fashion portrait in a black embroidered dress and wide-brim hat.",
    },
  },
  {
    id: "drone",
    title: "Drone Videography",
    summary:
      "Aerial coverage for films, properties, and events when the brief calls for scale.",
  },
  {
    id: "social-media",
    title: "Social Media Content",
    summary:
      "Short-form video and stills planned for the platforms where a brand actually shows up.",
    still: {
      src: "/media/fashion-07.jpg",
      alt: "Studio fashion portrait in a yellow and sand striped dress.",
    },
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    summary:
      "Posters, campaign frames, and social graphics that hold a consistent visual line.",
  },
  {
    id: "branding",
    title: "Branding",
    summary:
      "Visual identity systems: marks, color, type, and the rules that keep a brand coherent.",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    summary:
      "Titles, explainers, and graphic sequences cut to picture and sound.",
  },
  {
    id: "product-photography",
    title: "Product Photography",
    summary:
      "Still images that present products with precise light, styling, and detail.",
  },
  {
    id: "event-coverage",
    title: "Event Coverage",
    summary:
      "Photography and video of launches, gatherings, and corporate events.",
  },
  {
    id: "live-streaming",
    title: "Live Streaming",
    summary:
      "Live broadcast coverage for events that need to reach an audience in the moment.",
  },
];

export type PackageId = "starter" | "business" | "corporate" | "premium";

export type Package = {
  id: PackageId;
  name: string;
  price: number;
  cta: string;
  features: string[];
  emphasis?: boolean;
};

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    price: 30000,
    cta: "Choose Starter",
    features: [
      "4 Short Videos",
      "12 Social Media Posts",
      "Basic Graphic Design",
      "Caption Writing",
      "Monthly Content Calendar",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 60000,
    cta: "Choose Business",
    features: [
      "8 Premium Videos",
      "Professional Photography",
      "Graphic Design",
      "Copywriting",
      "Social Media Scheduling",
      "Monthly Strategy Meeting",
    ],
  },
  {
    id: "corporate",
    name: "Corporate",
    price: 120000,
    cta: "Choose Corporate",
    emphasis: true,
    features: [
      "12 Premium Videos",
      "Commercial Production",
      "Motion Graphics",
      "Drone Coverage",
      "Full Brand Management",
      "Analytics Report",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 180000,
    cta: "Choose Premium",
    features: [
      "Unlimited Creative Support",
      "Full Social Media Management",
      "TV Commercial Production",
      "Dedicated Production Team",
      "Weekly Content Creation",
      "Growth Strategy",
    ],
  },
];

export function formatBirr(amount: number) {
  return new Intl.NumberFormat("en-US").format(amount);
}

export function getPackage(id: string | null | undefined) {
  if (!id) return undefined;
  return packages.find((item) => item.id === id);
}

export const strengths = [
  {
    title: "4K Cinematic Production",
    text: "Picture captured and finished to a cinematic standard.",
  },
  {
    title: "Professional Creative Team",
    text: "Directors, shooters, editors, and designers on the work.",
  },
  {
    title: "Fast Turnaround Time",
    text: "Schedules built to move without dropping the grade.",
  },
  {
    title: "Premium Equipment",
    text: "Production tools chosen for image, sound, and reliability.",
  },
  {
    title: "Creative Strategy",
    text: "Ideas tied to what the brand needs the work to do.",
  },
  {
    title: "Dedicated Project Manager",
    text: "One person accountable from the first call to delivery.",
  },
  {
    title: "Monthly Content Planning",
    text: "A calendar so the month is designed, not improvised.",
  },
  {
    title: "Brand Growth Focus",
    text: "Work judged by whether the brand gets sharper and more visible.",
  },
] as const;

export const processSteps = [
  {
    title: "Consultation",
    text: "Understanding the client's business, goals, and expectations.",
  },
  {
    title: "Planning",
    text: "Developing the creative direction and production strategy.",
  },
  {
    title: "Script Writing",
    text: "Preparing concepts, scripts, and storyboards.",
  },
  {
    title: "Production",
    text: "Professional filming, photography, and content creation.",
  },
  {
    title: "Editing",
    text: "Color grading, sound design, motion graphics, and post-production.",
  },
  {
    title: "Delivery",
    text: "Delivering the final approved creative content.",
  },
  {
    title: "Performance Review",
    text: "Reviewing content performance and identifying opportunities for improvement.",
  },
] as const;

export const partners = [
  "TOMI FASHION",
  "HENI AFRO BEAUTY",
  "VERONICA ADANE",
  "ADONAY",
  "HABIBA ABAS",
] as const;

export const terms = [
  "50% advance payment before project starts.",
  "Remaining balance before final delivery.",
  "One free revision; additional revisions charged separately.",
  "Raw footage is not included unless agreed in writing.",
  "Travel and accommodation costs, if required, are billed separately.",
  "Delivery timelines begin after all required materials are received.",
] as const;

export const portfolioCategories = [
  "All",
  "Commercials",
  "Fashion",
  "Restaurants",
  "Hotels",
  "Real Estate",
  "Music Videos",
  "Corporate Events",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioItem = {
  id: string;
  title: string;
  /**
   * "Film" is archive footage that does not belong in a named category.
   * It appears under All, and it is not offered as its own filter.
   */
  category: Exclude<PortfolioCategory, "All"> | "Film";
  kind: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  description?: string;
  featured?: boolean;
  /** portrait stills are 3:4; story films are 9:16; landscape films are 16:9 */
  ratio: "portrait" | "landscape" | "story";
  /** Original filename in the studio archive. Not shown on the site. */
  source: string;
};

/**
 * Add a project by appending an object. Point `src` at a file in
 * `public/media`. Use a neutral title until the project name is confirmed.
 */
export const portfolio: PortfolioItem[] = [
  {
    id: "fashion-01",
    title: "Featured Fashion 01",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-01.jpg",
    alt: "Studio fashion portrait in a black embroidered dress, long gloves, and a wide-brim hat.",
    description: "Studio fashion portrait.",
    ratio: "portrait",
    source: "IMG_1664.JPG",
  },
  {
    id: "fashion-02",
    title: "Featured Fashion 02",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-02.jpg",
    alt: "Studio fashion portrait with a gold headpiece and sheer black draping.",
    description: "Studio fashion portrait.",
    featured: true,
    ratio: "portrait",
    source: "IMG_1663.JPG",
  },
  {
    id: "fashion-03",
    title: "Featured Fashion 03",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-03.jpg",
    alt: "Studio fashion portrait in a nude lace dress with ruffled sleeves.",
    description: "Studio fashion portrait.",
    featured: true,
    ratio: "portrait",
    source: "IMG_1669.JPG",
  },
  {
    id: "fashion-04",
    title: "Featured Fashion 04",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-04.jpg",
    alt: "Profile studio fashion portrait in a nude lace dress.",
    description: "Studio fashion portrait.",
    ratio: "portrait",
    source: "IMG_1660.JPG",
  },
  {
    id: "fashion-05",
    title: "Featured Fashion 05",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-05.jpg",
    alt: "Studio fashion portrait in a black ruffled dress.",
    description: "Studio fashion portrait.",
    ratio: "portrait",
    source: "IMG_1659.JPG",
  },
  {
    id: "fashion-06",
    title: "Featured Fashion 06",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-06.jpg",
    alt: "Studio fashion portrait in an olive and rust knit set.",
    description: "Studio fashion portrait.",
    ratio: "portrait",
    source: "IMG_1661.JPG",
  },
  {
    id: "fashion-07",
    title: "Featured Fashion 07",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-07.jpg",
    alt: "Studio fashion portrait in a yellow and sand striped dress.",
    description: "Studio fashion portrait.",
    featured: true,
    ratio: "portrait",
    source: "IMG_1668.JPG",
  },
  {
    id: "fashion-08",
    title: "Featured Fashion 08",
    category: "Fashion",
    kind: "image",
    src: "/media/fashion-08.jpg",
    alt: "Seated studio fashion portrait in a tan jacket and brown set, on a green marble table.",
    description: "Studio fashion portrait.",
    featured: true,
    ratio: "portrait",
    source: "IMG_1671.JPG",
  },
  {
    id: "film-tv",
    title: "Featured Film 01",
    category: "Film",
    kind: "video",
    src: "/media/reel-hero.mp4",
    poster: "/media/poster-tv.jpg",
    alt: "Television segment from the studio archive.",
    description: "Television segment from the studio archive.",
    ratio: "landscape",
    source: "IMG_7765.MP4",
  },
  {
    id: "film-presenter",
    title: "Featured Film 02",
    category: "Film",
    kind: "video",
    src: "/media/reel-02.mp4",
    poster: "/media/poster-presenter.jpg",
    alt: "Direct-to-camera film from the studio archive.",
    description: "Direct-to-camera film from the studio archive.",
    ratio: "story",
    source: "IMG_0750.MP4",
  },
  {
    id: "commercial-01",
    title: "Featured Commercial 01",
    category: "Commercials",
    kind: "video",
    src: "/media/film-04.mp4",
    poster: "/media/poster-commercial-01.jpg",
    alt: "Product film from the studio archive.",
    description: "Product film from the studio archive.",
    ratio: "story",
    source: "tiktok_veronicaadane_7489428201555397943.mp4",
  },
  {
    id: "commercial-02",
    title: "Featured Commercial 02",
    category: "Commercials",
    kind: "video",
    src: "/media/film-05.mp4",
    poster: "/media/poster-commercial-02.jpg",
    alt: "Studio commercial from the archive.",
    description: "Studio commercial from the archive.",
    ratio: "story",
    source: "tiktok_veronicaadane_7499400985593384198.mp4",
  },
  {
    id: "hotel-01",
    title: "Featured Hotel Film",
    category: "Hotels",
    kind: "video",
    src: "/media/film-03.mp4",
    poster: "/media/poster-hotel.jpg",
    alt: "Film photographed in a hotel room.",
    description: "Film photographed in a hotel room.",
    ratio: "story",
    source: "tiktok_veronicaadane_7490955584892603653.mp4",
  },
  {
    id: "fashion-film-01",
    title: "Fashion Film 01",
    category: "Fashion",
    kind: "video",
    src: "/media/film-01.mp4",
    poster: "/media/poster-fashion-01.jpg",
    alt: "Fashion film from the studio archive.",
    description: "Fashion film from the studio archive.",
    ratio: "story",
    source: "tiktok_veronicaadane_7619269125835214100.mp4",
  },
  {
    id: "fashion-film-02",
    title: "Fashion Film 02",
    category: "Fashion",
    kind: "video",
    src: "/media/film-02.mp4",
    poster: "/media/poster-fashion-02.jpg",
    alt: "Fashion film from the studio archive.",
    description: "Fashion film from the studio archive.",
    ratio: "story",
    source: "tiktok_veronicaadane_7487886398289218871.mp4",
  },
  {
    id: "fashion-film-03",
    title: "Fashion Film 03",
    category: "Fashion",
    kind: "video",
    src: "/media/film-06.mp4",
    poster: "/media/poster-fashion-03.jpg",
    alt: "Studio fashion film.",
    description: "Studio fashion film.",
    ratio: "story",
    source: "tiktok_veronicaadane_7482746977239747846.mp4",
  },
  {
    id: "fashion-film-04",
    title: "Fashion Film 04",
    category: "Fashion",
    kind: "video",
    src: "/media/film-07.mp4",
    poster: "/media/poster-fashion-04.jpg",
    alt: "Fashion film from the studio archive.",
    description: "Fashion film from the studio archive.",
    ratio: "story",
    source: "tiktok_veronicaadane_7553183316820774155.mp4",
  },
];

/**
 * The uploaded landscape reel is a television broadcast with another
 * network's logo, so it is not used as the homepage background.
 * The hero uses the sharpest studio photograph instead.
 * Drop a clean showreel at public/media/hero.mp4 and set `video` to that path.
 */
export const heroMedia = {
  video: "",
  poster: "/media/hero-poster.jpg",
};

export function featuredWork() {
  const picked = portfolio.filter((item) => item.featured);
  return picked.length > 0 ? picked : portfolio.slice(0, 4);
}
