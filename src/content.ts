export const meta = {
  name: "Samet Nazli",
  initials: "SN",
  role: "Roblox Artist",
  roles: [
    "Commission Artist",
    "Thumbnail Designer",
    "Character Illustrator",
    "Poster-Driven Visual Artist",
  ],
  location: "Turkey",
  available: true,
  availabilityNote: "Commissions available on request",
  email: "",
  cvUrl: "",
  photoUrl: "",
};

export const hero = {
  badge: "Roblox Art · Commission Work",
  heading: "I create artwork that helps Roblox projects stop the scroll.",
  sub: "Most of my work is made for Roblox developers: commissioned illustrations, thumbnails, banners, and promo visuals. I also share personal studies on X, where I explore layered faces, stronger lighting, blur-heavy framing, and cleaner poster-like presentation.",
  ctas: [
    { label: "View selected work", href: "#work", primary: true },
    { label: "Visit my X profile", href: "https://x.com/_SametNazli", primary: false },
  ],
};

export const about = {
  kicker: "about",
  title: "Anime-driven energy, Roblox-focused visuals, and color that carries the mood.",
  body: [
    "I’m Samet, a Roblox artist creating commissioned artwork, thumbnails, and character-led visuals for developers and online releases. I’m drawn to images that feel immediate: strong contrast, focused lighting, and a clear center of attention.",
    "I don’t only want an illustration to look good—I want it to communicate the mood of the game or post in a single glance. That means composition, typography, color pressure, and character expression all have to work together.",
    "On my X profile, I share both client work and personal studies. Some posts are direct commission pieces, while others are experiments in layered anime faces, blur, color transitions, and cleaner presentation." ,
  ],
  stats: [
    { value: 1300, suffix: "+", label: "x followers" },
    { value: 260, suffix: "+", label: "posts shared" },
    { value: 2016, suffix: "", label: "joined x" },
    { value: 3, suffix: "", label: "main lanes" },
  ],
};

export const skills = [
  {
    group: "What I make",
    items: [
      "Roblox thumbnails",
      "Commission illustrations",
      "Game banners",
      "Character-focused promo art",
    ],
  },
  {
    group: "Visual language",
    items: [
      "Layered anime faces",
      "Strong glow",
      "Motion blur",
      "Gradient transitions",
      "Poster-inspired layouts",
    ],
  },
  {
    group: "Who it is for",
    items: [
      "Roblox developers",
      "Game promos",
      "X / Twitter posts",
      "Personal art drops",
    ],
  },
  {
    group: "Delivery style",
    items: ["Thumbnail crop", "Banner crop", "PNG export", "Alt versions"],
  },
];

export const styleNotes = [
  {
    title: "Layered face studies",
    body: "Close-up faces let me push emotion, contrast, and texture. Those studies sharpen the same instincts I use in commission work: where the eye lands first, how light cuts a face, and how to keep a frame memorable.",
  },
  {
    title: "Heat, glow, and impact",
    body: "A lot of my stronger pieces sit on dark foundations with bursts of orange, red, cyan, or electric blue. That mix helps action scenes feel louder without losing clarity.",
  },
  {
    title: "UI-inspired presentation",
    body: "Some recent studies borrow from modern interface aesthetics: blur, transparency, cleaner spacing, and more controlled framing. I’m not presenting myself as a UI designer; I’m using that polish as part of the visual presentation.",
  },
  {
    title: "Scroll-stopping composition",
    body: "Whether it’s a thumbnail or a post, I want the silhouette, focal point, and color balance to make someone stop before they even process the details.",
  },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  previewImageUrl: string;
  xPostUrl: string;
};

export const projects: Project[] = [
  {
    title: "Latest Commissioned Artworks",
    category: "Commission",
    year: "2026",
    description: "A recent post collecting some of my newer commissioned pieces in one place.",
    previewImageUrl: "https://mosaic.fxtwitter.com/jpeg/2107644565012529491/HT_bF28WEAAZgGt/HT_bGfIXQAAeyHV",
    xPostUrl: "https://x.com/_SametNazli/status/2107644565012529491",
  },
  {
    title: "Artworks for Sale",
    category: "Commission",
    year: "2026",
    description: "A sale post built around finished artwork examples and a more direct release format.",
    previewImageUrl: "https://pbs.twimg.com/media/HQ66sf3X0AEbfXZ.jpg?name=orig",
    xPostUrl: "https://x.com/_SametNazli/status/2093817088427069578",
  },
  {
    title: "Layered Anime Faces",
    category: "Personal",
    year: "2026",
    description: "A study post focused on face rendering, layering, and expression-led composition.",
    previewImageUrl: "https://mosaic.fxtwitter.com/jpeg/2076307268321075475/HNCEJXPWwAAF8bM/HNCEKrQXwAAsgXo/HNCELqlW0AAVcSr/HNCEMeIWoAAevjR",
    xPostUrl: "https://x.com/_SametNazli/status/2076307268321075475",
  },
  {
    title: "More Female Faces",
    category: "Personal",
    year: "2026",
    description: "Another face study drop where I kept pushing mood, softness, and cleaner portrait rhythm.",
    previewImageUrl: "https://mosaic.fxtwitter.com/jpeg/2076036079514206349/HM-MdTQXoAATucg/HM-Mdt8XoAA9REZ/HM-NGYVWUAAYZ5h/HM-PwPRXIAEW87Y",
    xPostUrl: "https://x.com/_SametNazli/status/2076036079514206349",
  },
  {
    title: "MS: Ken Commission",
    category: "Commission",
    year: "2026",
    description: "A commissioned artwork centered on a single character and a more focused dramatic setup.",
    previewImageUrl: "https://pbs.twimg.com/media/HMtQbDBWIAAIta5.jpg?name=orig",
    xPostUrl: "https://x.com/_SametNazli/status/2074842496903868614",
  },
  {
    title: "Project Slayers Thumbnails",
    category: "Poster / UI-Inspired",
    year: "2023",
    description: "A Roblox thumbnail set built with fast readability and stronger visual punch in mind.",
    previewImageUrl: "https://mosaic.fxtwitter.com/jpeg/1686743442452320257/F2iDkn0XkAAoCyi/F2iDlduWYAAS30V/F2iDmSJXwAAtnfX",
    xPostUrl: "https://x.com/_SametNazli/status/1686743442452320257",
  },
];

export const projectCategories = ["All", "Commission", "Personal", "Poster / UI-Inspired"];

export const experience = [
  {
    period: "2026 — now",
    role: "I’ve been refining how I present my work publicly",
    org: "X / personal archive",
    body: "I started being more deliberate about how I show commission work next to personal studies, so the overall body of work feels more coherent instead of just scattered posts.",
    current: true,
  },
  {
    period: "2026",
    role: "I leaned harder into faces, blur, and tighter framing",
    org: "personal studies",
    body: "A lot of the recent face studies came from wanting more control over expression, color pressure, and the first focal point inside an image.",
    current: false,
  },
  {
    period: "2023 — 2026",
    role: "I kept building commission work for Roblox developers",
    org: "promo visuals and thumbnails",
    body: "This is where most of the practical work sits for me: making artwork that has to read quickly, feel strong, and help sell the mood of a project immediately.",
    current: false,
  },
  {
    period: "2016 — start",
    role: "I began sharing work online and shaping my public style",
    org: "X account",
    body: "That was the beginning of the archive. Over time it turned into a place where client work, experiments, and visual identity all started meeting each other.",
    current: false,
  },
];

export const services = [
  {
    icon: "target" as const,
    title: "Roblox thumbnail art",
    body: "Artwork made to read quickly, hit hard, and carry the mood of a game even at small sizes.",
  },
  {
    icon: "user" as const,
    title: "Commissioned character visuals",
    body: "Character-led scenes, promo illustrations, and artwork built around a clearer dramatic focus.",
  },
  {
    icon: "frame" as const,
    title: "Poster-style studies",
    body: "Cleaner, more presentation-led visuals built around blur, contrast, and stronger color relationships.",
  },
  {
    icon: "megaphone" as const,
    title: "Social release art",
    body: "Artwork for X posts, banners, announcements, and personal drops that still feels curated instead of disposable.",
  },
];

export const socials = [
  {
    label: "X / Twitter",
    handle: "@_SametNazli",
    href: "https://x.com/_SametNazli",
    icon: "x" as const,
  },
  {
    label: "Alt account",
    handle: "@_ssametto",
    href: "https://x.com/_ssametto",
    icon: "at" as const,
  },
  {
    label: "Discord",
    handle: "sametto",
    href: "https://discord.com/app",
    icon: "discord" as const,
  },
];

export const contact = {
  primaryLabel: "X / Twitter",
  primaryHandle: "@_SametNazli",
  primaryHref: "https://x.com/_SametNazli",
  altLabel: "Alt account",
  altHandle: "@_ssametto",
  altHref: "https://x.com/_ssametto",
  discord: "sametto",
  contactNote:
    "You can use the commission brief first, then message me through X DM or Discord. That usually makes the process cleaner from the start.",
};

export type BriefField = {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "count";
  helper?: string;
  min?: number;
  max?: number;
  placeholder?: string;
  required?: boolean;
  options?: string[];
};

export type BriefGroup = {
  id: string;
  title: string;
  hint: string;
  fields: BriefField[];
};

export const briefGroups: BriefGroup[] = [
  {
    id: "summary",
    title: "1 · Project summary",
    hint: "You can use this part to explain what the piece is for and what kind of artwork you need.",
    fields: [
      {
        id: "project",
        label: "Game / project name",
        type: "text",
        placeholder: "Example: your Roblox game title or release name",
        required: true,
      },
      {
        id: "format",
        label: "Type of work",
        type: "select",
        options: ["Thumbnail", "Banner", "Character art", "Poster", "Promo visual", "Other"],
        required: true,
      },
      {
        id: "platform",
        label: "Where will it be used?",
        type: "text",
        placeholder: "Roblox thumbnail, X post, Discord",
      },
      {
        id: "deadline",
        label: "Deadline / urgency",
        type: "text",
        placeholder: "Example: within 1 week / no rush",
      },
    ],
  },
  {
    id: "visual",
    title: "2 · Visual direction",
    hint: "You can describe what the piece should feel like, not only what it should contain.",
    fields: [
      {
        id: "characters",
        label: "Characters / scene",
        type: "textarea",
        placeholder: "How many characters, what are they doing, what angle or pose matters most?",
        required: true,
      },
      {
        id: "characterCount",
        label: "Character count",
        type: "count",
        min: 1,
        max: 10,
        helper: "You can include 1 character in the base price; each extra character adds +10K R$.",
      },
      {
        id: "mood",
        label: "Mood / vibe",
        type: "textarea",
        placeholder: "Example: dark, boss-fight, emotional, bright, cinematic, clean, high contrast",
      },
      {
        id: "palette",
        label: "Color direction",
        type: "text",
        placeholder: "Example: orange + teal / blue + white / neon green + black + purple",
      },
      {
        id: "refs",
        label: "Reference links",
        type: "textarea",
        placeholder: "You can paste X links, Pinterest boards, screenshots, or examples of work you like",
        required: true,
      },
    ],
  },
  {
    id: "delivery",
    title: "3 · Delivery and contact",
    hint: "You can use this part for the practical details so the process is easier for both of us.",
    fields: [
      {
        id: "size",
        label: "Size / ratio",
        type: "text",
        placeholder: "Example: 1920x1080 / 1:1 / banner crop too",
      },
      {
        id: "deliver",
        label: "What should be delivered?",
        type: "textarea",
        placeholder: "PNG, extra crops, textless version, alternate colors, etc.",
      },
      {
        id: "budget",
        label: "Budget range",
        type: "text",
        placeholder: "Example: 50K R$",
      },
      {
        id: "contact",
        label: "Your Discord or X handle",
        type: "text",
        placeholder: "Example: @username / discordname",
        required: true,
      },
      {
        id: "extra",
        label: "Anything else I should know?",
        type: "textarea",
        placeholder: "Logo, text, specific do-not-do notes, alternate language version, etc.",
      },
    ],
  },
];

export const totalBriefFields = briefGroups.reduce((n, g) => n + g.fields.length, 0);

export const EXTRA_CHARACTER_PRICE_K = 10;

export function characterCountFrom(value: string | undefined) {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

export function extraCharacterAddOn(count: number) {
  return `+${Math.max(0, count - 1) * EXTRA_CHARACTER_PRICE_K}K R$`;
}
