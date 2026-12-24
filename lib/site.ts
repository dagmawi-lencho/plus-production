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
  phoneDisplay: "+251 97 323 4567",
  phoneTel: "+251973234567",
  whatsapp: "https://wa.me/251973234567",
  /** Set when the live domain exists, e.g. "https://plusproduction.et" */
  url: "",
  /** Leave blank until a real address exists. Blank values are not shown. */
  email: "Dagiplus3@gmail.com",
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
    title: "Campaign Films",
    summary:
      "A film with a job to do. Concept, shoot, grade, and a cut that can run on a brand’s own platforms.",
  },
  {
    id: "corporate-films",
    title: "Company Stories",
    summary:
      "Profile films and internal pieces that sound like the company, not like a template.",
  },
  {
    id: "tv-commercials",
    title: "Broadcast Spots",
    summary: "Commercials finished for television and the screens that sit beside it.",
  },
  {
    id: "photography",
    title: "Photography",
    summary: "Portraits and campaign stills, lit in the studio or held on location.",
  },
  {
    id: "lip-sync",
    title: "Lip-Sync",
    summary:
      "Performance videos locked to the vocal. The picture follows the voice, line for line.",
  },
  {
    id: "social-media",
    title: "Social Films",
    summary:
      "Short films planned for the feed, shot as a series instead of resized afterthoughts.",
  },
  {
    id: "graphic-design",
    title: "Graphics",
    summary: "Posters, covers, and campaign frames that belong on the same visual line.",
  },
  {
    id: "branding",
    title: "Identity",
    summary: "The mark, the palette, the type, and the rules that keep a brand from drifting.",
  },
  {
    id: "motion-graphics",
    title: "Motion",
    summary: "Titles, explainers, and graphic sequences timed to the picture and the track.",
  },
  {
    id: "product-photography",
    title: "Product Stills",
    summary: "Objects photographed for light, material, and detail.",
  },
  {
    id: "event-coverage",
    title: "Events",
    summary:
      "Launches and gatherings, covered from the room to the cut. Event packages run from ETB 200,000 to ETB 300,000.",
  },
  {
    id: "live-streaming",
    title: "Live",
    summary: "The room, broadcast while it is still happening.",
  },
];

export type PackageGroupId = "content" | "event" | "lip-sync";

export const packageGroups: { id: PackageGroupId; title: string }[] = [
  { id: "content", title: "Content" },
  { id: "event", title: "Event" },
  { id: "lip-sync", title: "Lip-sync" },
];

export type PackageId =
  | "one-video"
  | "ermja"
  | "guzo"
  | "kefta"
  | "silver"
  | "gold"
  | "platinum"
  | "single"
  | "starter"
  | "growth";

export type Package = {
  id: PackageId;
  group: PackageGroupId;
  name: string;
  price: number;
  /** Shown beside the price, e.g. the per-video rate. */
  priceNote?: string;
  cta: string;
  features: string[];
  emphasis?: boolean;
};

export const packages: Package[] = [
  {
    id: "one-video",
    group: "content",
    name: "Single Video",
    price: 15000,
    cta: "Choose Single Video",
    features: [
      "1 video",
      "Script writing",
      "Shot with a professional camera and lighting",
    ],
  },
  {
    id: "ermja",
    group: "content",
    name: "Ermja",
    price: 120000,
    priceNote: "15,000 per video",
    cta: "Choose Ermja",
    features: [
      "8 videos / month",
      "Script writing",
      "Shot with a professional camera and lighting",
    ],
  },
  {
    id: "guzo",
    group: "content",
    name: "Guzo",
    price: 180000,
    priceNote: "15,000 per video",
    cta: "Choose Guzo",
    emphasis: true,
    features: [
      "12 videos / month",
      "4 post designs",
      "Script writing",
      "Professional host",
      "Shot with a professional camera and lighting",
      "Unlimited photoshoots",
    ],
  },
  {
    id: "kefta",
    group: "content",
    name: "Kefta",
    price: 240000,
    priceNote: "15,000 per video",
    cta: "Choose Kefta",
    features: [
      "16 videos / month",
      "10 post designs",
      "Rebranding",
      "Professional host",
      "Shot with a professional camera and lighting",
      "Sales funnel structure",
      "Unlimited photoshoots",
    ],
  },
  {
    id: "silver",
    group: "event",
    name: "Silver",
    price: 200000,
    cta: "Choose Silver",
    features: [
      "1 videographer and 1 photographer",
      "1 highlight video (2–3 min)",
      "100 edited photos",
      "3 short vertical videos",
    ],
  },
  {
    id: "gold",
    group: "event",
    name: "Gold",
    price: 275000,
    cta: "Choose Gold",
    emphasis: true,
    features: [
      "2 videographers and 1 photographer",
      "Highlight video and full event video",
      "200 edited photos",
      "6 short vertical videos",
      "Drone shots",
    ],
  },
  {
    id: "platinum",
    group: "event",
    name: "Platinum",
    price: 300000,
    cta: "Choose Platinum",
    features: [
      "4 videographers and 2 photographers",
      "Highlight video, full event video and same-day edit",
      "300+ edited photos",
      "10 short vertical videos",
      "Drone shots and professional host",
      "Meta ads to promote the event",
    ],
  },
  {
    id: "single",
    group: "lip-sync",
    name: "Single",
    price: 25000,
    cta: "Choose Single",
    features: [
      "1 lip-sync video",
      "Shot with a professional camera and lighting",
      "Editing and color grading",
    ],
  },
  {
    id: "starter",
    group: "lip-sync",
    name: "Starter",
    price: 92000,
    priceNote: "23,000 per video",
    cta: "Choose Starter",
    emphasis: true,
    features: [
      "4 lip-sync videos",
      "Professional camera and lighting",
      "Editing, color grading and captions",
      "Script support",
    ],
  },
  {
    id: "growth",
    group: "lip-sync",
    name: "Growth",
    price: 176000,
    priceNote: "22,000 per video",
    cta: "Choose Growth",
    features: [
      "8 lip-sync videos",
      "Professional camera and lighting",
      "Editing, color grading and captions",
      "Script and content planning",
    ],
  },
];

export function packageLabel(item: Package) {
  const group = packageGroups.find((entry) => entry.id === item.group);
  return group ? `${group.title} — ${item.name}` : item.name;
}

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

export type Partner = {
  name: string;
  /** Square logo or profile picture in public/media/partners. The circle stays empty until one is set. */
  image?: string;
};

export const partners: Partner[] = [
  { name: "TOMI FASHION", image: "/media/partners/tomi-fashion.jpg" },
  { name: "HENI AFRO BEAUTY", image: "/media/partners/heni-afro-beauty.jpg" },
  { name: "VERONICA ADANE", image: "/media/partners/veronica-adane.jpg" },
  { name: "ADONAY", image: "/media/partners/adonay.jpg" },
  { name: "HABIBA ABAS" },
  { name: "EMU FURNITURE", image: "/media/partners/emu-furniture.jpg" },
  { name: "ZEIMA", image: "/media/partners/zeima.jpg" },
];

export const feedback = {
  name: "Veronica Adane",
  source: "Facebook",
  image: "/media/partners/veronica-adane.jpg",
  quote:
    "1 Photographer እንደምፈልግ መልዕክቴን ባስተላለፍኩ ሰዓት ከ 3000 በላይ ተወዳዳሪዎች ተሳትፈው ነበር ከስሩ አጃርቴ ጋር በመሆን ከባድ ቻሌንጆች እያሰጠን በማወዳደር ላይ ነበርን፤ 1 ሰው ብቻ የተፈለገ ስለሆነ እንጂ ከሁላችሁም ጋር ብሰራ ደስ ባለኝ ነበር፤ ለማንኛውም በትላንትናው እለት አሸናፊው ተመርጦ ወደ ስራ ገብቷል፤ ሁላችሁም የተሳተፋችሁ ተወዳዳሪዎች ከልቤ አመሰግናለሁ፤ በጣም አከብራችኋለሁ፤ ወደፊት በሌላ ስራ እንገናኛለን ❤️🙏",
};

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
  "Fashion",
  "Beauty",
  "Events",
  "Commercials",
  "Lip-sync",
  "Testimonials",
  "Hotels",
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
  /** Shape of the original file, used by the lightbox. Grid tiles are all 3:4. */
  ratio: "portrait" | "landscape" | "story";
  /** Original filename in the studio archive. Not shown on the site. */
  source: string;
};

type FilmInput = Omit<PortfolioItem, "kind" | "ratio" | "alt" | "description"> & {
  poster: string;
  alt?: string;
  ratio?: PortfolioItem["ratio"];
};

function film({ alt, ratio = "story", ...item }: FilmInput): PortfolioItem {
  const text = alt || `${item.category} film from the studio archive.`;
  return { ...item, kind: "video", ratio, alt: text, description: text };
}

function still(
  item: Omit<PortfolioItem, "kind" | "ratio" | "description"> & { ratio?: PortfolioItem["ratio"] },
): PortfolioItem {
  return { ratio: "portrait", ...item, kind: "image", description: item.alt };
}

/**
 * Add a project by appending an object. Point `src` at a file in
 * `public/media`. Use a neutral title until the project name is confirmed.
 * Films are compressed to 720p H.264 for the web.
 */
export const portfolio: PortfolioItem[] = [
  film({ id: "plus-film", title: "PLUS PRODUCTION Film", category: "Testimonials", src: "/media/reel-plus.mp4", poster: "/media/reel-plus.jpg", alt: "PLUS PRODUCTION studio film.", source: "plus production.mp4" }),
  film({ id: "beauty-film-01", title: "Beauty Film 01", category: "Beauty", src: "/media/reel-4160.mp4", poster: "/media/reel-4160.jpg", alt: "Hair styling film.", source: "IMG_4160.MP4" }),
  film({ id: "event-film-01", title: "Event Film 01", category: "Events", src: "/media/reel-0686.mp4", poster: "/media/reel-0686.jpg", alt: "Live band at a night event.", source: "IMG_0686.MOV" }),
  film({ id: "fashion-film-03", title: "Fashion Film 03", category: "Fashion", src: "/media/film-06.mp4", poster: "/media/poster-fashion-03.jpg", alt: "Studio fashion film.", source: "tiktok_veronicaadane_7482746977239747846.mp4" }),
  film({ id: "commercial-03", title: "Featured Commercial 03", category: "Commercials", src: "/media/reel-0960.mp4", poster: "/media/reel-0960.jpg", source: "IMG_0960.MOV" }),
  film({ id: "event-film-02", title: "Event Film 02", category: "Events", src: "/media/reel-4657.mp4", poster: "/media/reel-4657.jpg", alt: "EMU Furniture event film.", source: "IMG_4657.MOV" }),
  film({ id: "commercial-01", title: "Featured Commercial 01", category: "Commercials", src: "/media/film-04.mp4", poster: "/media/poster-commercial-01.jpg", alt: "Product film from the studio archive.", source: "tiktok_veronicaadane_7489428201555397943.mp4" }),
  film({ id: "fashion-film-05", title: "Fashion Film 05", category: "Fashion", src: "/media/reel-7814.mp4", poster: "/media/reel-7814.jpg", alt: "Traditional dress fashion film.", source: "IMG_7814.MOV" }),
  film({ id: "commercial-02", title: "Featured Commercial 02", category: "Commercials", src: "/media/film-05.mp4", poster: "/media/poster-commercial-02.jpg", alt: "Studio commercial from the archive.", source: "tiktok_veronicaadane_7499400985593384198.mp4" }),
  film({ id: "beauty-film-02", title: "Beauty Film 02", category: "Beauty", src: "/media/reel-beauty-01.mp4", poster: "/media/reel-beauty-01.jpg", alt: "Makeup transformation film.", source: "beauty.MOV" }),
  film({ id: "fashion-film-06", title: "Fashion Film 06", category: "Fashion", src: "/media/reel-fashion-01.mp4", poster: "/media/reel-fashion-01.jpg", alt: "Fashion film in a leopard print set.", source: "IMG_4414.MOV" }),
  film({ id: "event-film-03", title: "Event Film 03", category: "Events", src: "/media/reel-event-02.mp4", poster: "/media/reel-event-02.jpg", alt: "VIP opening recap at Tomi Fashion.", source: "tomi vip recap video 1.mp4" }),
  film({ id: "beauty-film-03", title: "Beauty Film 03", category: "Beauty", src: "/media/reel-beauty-02.mp4", poster: "/media/reel-beauty-02.jpg", alt: "Traditional beauty look film.", source: "beauty.MP4" }),
  film({ id: "fashion-film-07", title: "Fashion Film 07", category: "Fashion", src: "/media/reel-fashion-02.mp4", poster: "/media/reel-fashion-02.jpg", alt: "Fashion store film.", source: "IMG_4520.MOV" }),
  film({ id: "event-film-04", title: "Event Film 04", category: "Events", src: "/media/reel-event-01.mp4", poster: "/media/reel-event-01.jpg", alt: "Outdoor celebration film.", source: "fashion.mov" }),
  film({ id: "beauty-film-04", title: "Beauty Film 04", category: "Beauty", src: "/media/reel-beauty-03.mp4", poster: "/media/reel-beauty-03.jpg", alt: "Bridal beauty film for Heni Afro Beauty.", source: "beautyy.MP4" }),
  still({ id: "event-01", title: "Event Photo 01", category: "Events", src: "/media/event-01.jpg", alt: "Guests arrive under red umbrellas at the EMU Furniture event.", source: "wfolio emu-furniture" }),
  still({ id: "event-02", title: "Event Photo 02", category: "Events", src: "/media/event-02.jpg", alt: "Host in traditional dress at the EMU Furniture backdrop.", source: "wfolio emu-furniture" }),
  still({ id: "event-03", title: "Event Photo 03", category: "Events", src: "/media/event-03.jpg", alt: "Arrival with red umbrellas at the EMU Furniture event.", source: "wfolio emu-furniture" }),
  still({ id: "event-04", title: "Event Photo 04", category: "Events", src: "/media/event-04.jpg", alt: "Speaker with a microphone at the EMU Furniture event.", source: "wfolio emu-furniture" }),
  still({ id: "event-05", title: "Event Photo 05", category: "Events", src: "/media/event-05.jpg", alt: "Guests at the EMU Furniture logo wall.", source: "wfolio emu-furniture" }),
  still({ id: "event-06", title: "Event Photo 06", category: "Events", src: "/media/event-06.jpg", alt: "Guest in traditional dress on a showroom sofa.", source: "wfolio emu-furniture" }),
  still({ id: "event-07", title: "Event Photo 07", category: "Events", src: "/media/event-07.jpg", alt: "Guests celebrating at the EMU Furniture event.", source: "wfolio emu-furniture" }),
  still({ id: "event-08", title: "Event Photo 08", category: "Events", src: "/media/event-08.jpg", alt: "Camera crew covering the EMU Furniture event.", source: "wfolio emu-furniture" }),
  still({ id: "fashion-01", title: "Featured Fashion 01", category: "Fashion", src: "/media/fashion-01.jpg", alt: "Studio fashion portrait in a black embroidered dress, long gloves, and a wide-brim hat.", source: "IMG_1664.JPG" }),
  still({ id: "fashion-02", title: "Featured Fashion 02", category: "Fashion", src: "/media/fashion-02.jpg", alt: "Studio fashion portrait with a gold headpiece and sheer black draping.", source: "IMG_1663.JPG" }),
  still({ id: "fashion-03", title: "Featured Fashion 03", category: "Fashion", src: "/media/fashion-03.jpg", alt: "Studio fashion portrait in a nude lace dress with ruffled sleeves.", source: "IMG_1669.JPG" }),
  still({ id: "fashion-04", title: "Featured Fashion 04", category: "Fashion", src: "/media/fashion-04.jpg", alt: "Profile studio fashion portrait in a nude lace dress.", source: "IMG_1660.JPG" }),
  still({ id: "fashion-05", title: "Featured Fashion 05", category: "Fashion", src: "/media/fashion-05.jpg", alt: "Studio fashion portrait in a black ruffled dress.", source: "IMG_1659.JPG" }),
  still({ id: "fashion-06", title: "Featured Fashion 06", category: "Fashion", src: "/media/fashion-06.jpg", alt: "Studio fashion portrait in an olive and rust knit set.", source: "IMG_1661.JPG" }),
  still({ id: "fashion-07", title: "Featured Fashion 07", category: "Fashion", src: "/media/fashion-07.jpg", alt: "Studio fashion portrait in a yellow and sand striped dress.", source: "IMG_1668.JPG" }),
  still({ id: "fashion-08", title: "Featured Fashion 08", category: "Fashion", src: "/media/fashion-08.jpg", alt: "Seated studio fashion portrait in a tan jacket and brown set, on a green marble table.", source: "IMG_1671.JPG" }),
  film({ id: "fashion-film-01", title: "Featured Commercial 04", category: "Commercials", src: "/media/film-01.mp4", poster: "/media/poster-fashion-01.jpg", source: "tiktok_veronicaadane_7619269125835214100.mp4" }),
  film({ id: "fashion-film-02", title: "Lip-sync Film 01", category: "Lip-sync", src: "/media/film-02.mp4", poster: "/media/poster-fashion-02.jpg", source: "tiktok_veronicaadane_7487886398289218871.mp4" }),
  film({ id: "fashion-film-04", title: "Featured Commercial 05", category: "Commercials", src: "/media/film-07.mp4", poster: "/media/poster-fashion-04.jpg", source: "tiktok_veronicaadane_7553183316820774155.mp4" }),
  film({ id: "hotel-01", title: "Featured Hotel Film", category: "Hotels", src: "/media/film-03.mp4", poster: "/media/poster-hotel.jpg", alt: "Film photographed in a hotel room.", source: "tiktok_veronicaadane_7490955584892603653.mp4" }),
  film({ id: "film-presenter", title: "Testimonial 02", category: "Testimonials", src: "/media/reel-02.mp4", poster: "/media/poster-presenter.jpg", alt: "Direct-to-camera testimonial.", source: "IMG_0750.MP4" }),
  film({ id: "film-tv", title: "Testimonial 01", category: "Testimonials", src: "/media/reel-hero.mp4", poster: "/media/poster-tv.jpg", alt: "Television testimonial segment.", ratio: "landscape", source: "IMG_7765.MP4" }),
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

export type ReelItem = { id: string; src: string; poster: string; label: string };

/** The homepage portfolio grid. All films are vertical 9:16, compressed to 720p for the web. */
export const homeReel: ReelItem[] = [
  { id: "reel-plus", src: "/media/reel-plus.mp4", poster: "/media/reel-plus.jpg", label: "PLUS PRODUCTION film" },
  { id: "reel-4160", src: "/media/reel-4160.mp4", poster: "/media/reel-4160.jpg", label: "Portfolio film 02" },
  { id: "reel-event-01", src: "/media/reel-event-01.mp4", poster: "/media/reel-event-01.jpg", label: "Portfolio film 03" },
  { id: "reel-tiktok-1", src: "/media/film-06.mp4", poster: "/media/poster-fashion-03.jpg", label: "Portfolio film 04" },
  { id: "reel-0960", src: "/media/reel-0960.mp4", poster: "/media/reel-0960.jpg", label: "Portfolio film 05" },
  { id: "reel-4657", src: "/media/reel-4657.mp4", poster: "/media/reel-4657.jpg", label: "Portfolio film 06" },
  { id: "reel-fashion-01", src: "/media/reel-fashion-01.mp4", poster: "/media/reel-fashion-01.jpg", label: "Portfolio film 07" },
  { id: "reel-7814", src: "/media/reel-7814.mp4", poster: "/media/reel-7814.jpg", label: "Portfolio film 08" },
  { id: "reel-tiktok-3", src: "/media/film-05.mp4", poster: "/media/poster-commercial-02.jpg", label: "Portfolio film 09" },
];
