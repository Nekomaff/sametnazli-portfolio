/*
 * Everything you might want to edit lives in this file:
 * links, texts, credits, artwork and the colour pair of every piece.
 */
import avatarSrc from "../assets/art/avatar.webp";
import demonSrc from "../assets/art/demon-piece.webp";
import legendsIconSrc from "../assets/art/legends-icon.webp";
import legendsSrc from "../assets/art/legends-thumb.webp";
import ragnarokSrc from "../assets/art/ragnarok.webp";
import eyesSrc from "../assets/art/slayers-eyes.webp";
import gardenSrc from "../assets/art/slayers-garden.webp";
import snowSrc from "../assets/art/slayers-snow.webp";

export const links = {
  discord: "sametto",
  x: "https://x.com/_SametNazli",
  xAlt: "https://x.com/_ssametto",
};

/** Set to false when you close commissions, the page updates its wording. */
export const commissionsOpen = true;

export const avatar = {
  src: avatarSrc,
  alt: "Samet's profile picture: an anime character in profile with blond hair and a black brush mark across the eyes.",
};

/** A colour pair. The card takes `tint` and `deep`, the page behind it takes the opposite. */
export type Scene = {
  tint: string;
  deep: string;
  base: string;
  glowA: string;
  glowB: string;
};

export type PieceId =
  | "demon"
  | "eyes"
  | "snow"
  | "garden"
  | "ragnarok"
  | "legends"
  | "legendsIcon";

export type Piece = {
  id: PieceId;
  title: string;
  kind: "Thumbnail" | "Icon";
  year: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The picture inside the posted frame: left, top, right, bottom (0 to 1). */
  inner: [number, number, number, number];
  /** Which part to keep when the picture is cropped (0 to 1). */
  focus: [number, number];
  /** Close-up used on the small buttons: centre x, centre y, size (share of the height). */
  close: [number, number, number];
  scene: Scene;
};

export const pieces: Record<PieceId, Piece> = {
  demon: {
    id: "demon",
    title: "Demon Piece",
    kind: "Thumbnail",
    year: 2024,
    src: demonSrc,
    width: 1920,
    height: 1080,
    alt: "A wooden ship with glowing windows tilts in a storm while a giant sea serpent opens its jaws around a ball of blue energy. A small fighter hovers above the masts.",
    inner: [0.072, 0.075, 0.93, 0.785],
    focus: [0.72, 0.4],
    close: [0.675, 0.33, 0.56],
    scene: {
      tint: "#2c6bc0",
      deep: "#0c2147",
      base: "#0b0c0f",
      glowA: "#fe7e3c",
      glowB: "#e4201b",
    },
  },
  eyes: {
    id: "eyes",
    title: "Project Slayers",
    kind: "Thumbnail",
    year: 2023,
    src: eyesSrc,
    width: 1600,
    height: 900,
    alt: "Close-up of two faces side by side. One has a pink eye ringed by dark red markings, the other stares straight ahead with a wide magenta eye. Strings of pale blue gems hang between them.",
    inner: [0.07, 0.072, 0.93, 0.765],
    focus: [0.86, 0.5],
    close: [0.785, 0.47, 0.44],
    scene: {
      tint: "#b32765",
      deep: "#470b28",
      base: "#03100f",
      glowA: "#10b5a4",
      glowB: "#0e6873",
    },
  },
  garden: {
    id: "garden",
    title: "Project Slayers",
    kind: "Thumbnail",
    year: 2023,
    src: gardenSrc,
    width: 1600,
    height: 900,
    alt: "A traditional Japanese house behind a green garden with a stone lantern. At the edge of the picture one character carries another on their back.",
    inner: [0.07, 0.072, 0.93, 0.765],
    focus: [0.5, 0.35],
    close: [0.53, 0.32, 0.5],
    scene: {
      tint: "#2f7d27",
      deep: "#0f3416",
      base: "#0c0514",
      glowA: "#a22cf0",
      glowB: "#d8338f",
    },
  },
  ragnarok: {
    id: "ragnarok",
    title: "Project Ragnarok",
    kind: "Icon",
    year: 2022,
    src: ragnarokSrc,
    width: 900,
    height: 900,
    alt: "Portrait of a gentleman with a plum wide-brimmed hat, a grey moustache and one red eye. Knives and red petals fall around him.",
    inner: [0.08, 0.08, 0.92, 0.79],
    focus: [0.5, 0.3],
    close: [0.51, 0.35, 0.46],
    scene: {
      tint: "#7b3fdc",
      deep: "#260c4e",
      base: "#050804",
      glowA: "#a9f52a",
      glowB: "#1f9a45",
    },
  },
  legends: {
    id: "legends",
    title: "Anime Legends",
    kind: "Thumbnail",
    year: 2021,
    src: legendsSrc,
    width: 1760,
    height: 990,
    alt: "Four Roblox heroes stand on a hillside of crimson trees beside a bright blue waterfall, with the Anime Legends logo in the corner.",
    inner: [0, 0.02, 1, 0.7],
    focus: [0.6, 0.7],
    close: [0.575, 0.5, 0.4],
    scene: {
      tint: "#c51c2a",
      deep: "#4c0710",
      base: "#040913",
      glowA: "#1ea2ee",
      glowB: "#1a45b8",
    },
  },
  snow: {
    id: "snow",
    title: "Project Slayers",
    kind: "Thumbnail",
    year: 2023,
    src: snowSrc,
    width: 1600,
    height: 900,
    alt: "A Roblox swordsman with dark red hair and a green checkered coat reaches for his sword in a snowy forest.",
    inner: [0.07, 0.072, 0.93, 0.765],
    focus: [0.52, 0.35],
    close: [0.51, 0.27, 0.42],
    scene: {
      tint: "#12705f",
      deep: "#073632",
      base: "#110405",
      glowA: "#e4201b",
      glowB: "#8a1024",
    },
  },
  legendsIcon: {
    id: "legendsIcon",
    title: "Anime Legends",
    kind: "Icon",
    year: 2021,
    src: legendsIconSrc,
    width: 900,
    height: 900,
    alt: "A red-haired swordsman with one eye shut holds a sword between his teeth. Yellow flames burn behind him and the Anime Legends logo runs across the front.",
    inner: [0.04, 0, 0.96, 0.62],
    focus: [0.48, 0.5],
    close: [0.49, 0.33, 0.44],
    scene: {
      tint: "#964003",
      deep: "#5c1c04",
      base: "#05061a",
      glowA: "#3d4cf7",
      glowB: "#1f8fe6",
    },
  },
};

/** Order of the pieces on the first screen. */
export const heroOrder: PieceId[] = [
  "demon",
  "garden",
  "ragnarok",
  "legends",
  "eyes",
  "snow",
  "legendsIcon",
];

export type Project = {
  id: string;
  title: string;
  text: string;
  client: { name: string; href: string };
  posted: string;
  format: string;
  posts: { label: string; href: string }[];
  pieces: PieceId[];
  /** Side of the page the card sits on. */
  side: "left" | "right";
};

export const projects: Project[] = [
  {
    id: "project-slayers",
    title: "Project Slayers",
    text: "Three thumbnails for a Demon Slayer inspired game with more than 680 million visits.",
    client: { name: "@Ouw0pp", href: "https://x.com/Ouw2204" },
    posted: "August 2023",
    format: "3 thumbnails",
    posts: [
      {
        label: "See the post on X",
        href: "https://x.com/_SametNazli/status/1686743442452320257",
      },
    ],
    pieces: ["eyes", "snow", "garden"],
    side: "right",
  },
  {
    id: "demon-piece",
    title: "Demon Piece",
    text: "A crew meets a sea serpent in the middle of a storm. There is a 30-second timelapse of this one under the post.",
    client: { name: "@DemonicKio", href: "https://x.com/LegendOfKio" },
    posted: "April 2024",
    format: "1 thumbnail",
    posts: [
      {
        label: "See the post on X",
        href: "https://x.com/_SametNazli/status/1783727410166268164",
      },
    ],
    pieces: ["demon"],
    side: "left",
  },
  {
    id: "anime-legends",
    title: "Anime Legends",
    text: "Thumbnail and icon for BlockZone, the studio behind Anime Fighting Simulator.",
    client: { name: "@BlockZone_", href: "https://x.com/BlockZoneGames" },
    posted: "April 2021",
    format: "1 thumbnail, 1 icon",
    posts: [
      {
        label: "Thumbnail on X",
        href: "https://x.com/_SametNazli/status/1377796232656138245",
      },
      {
        label: "Icon on X",
        href: "https://x.com/_SametNazli/status/1380265505177669632",
      },
    ],
    pieces: ["legends", "legendsIcon"],
    side: "right",
  },
  {
    id: "project-ragnarok",
    title: "Project Ragnarok",
    text: "Icons get seen small, so the hat, the face and the knives fill the whole square.",
    client: { name: "@KuroxityIsTaken", href: "https://x.com/KuroxityIsTaken" },
    posted: "May 2022",
    format: "1 icon",
    posts: [
      {
        label: "See the post on X",
        href: "https://x.com/_SametNazli/status/1529543498801762306",
      },
    ],
    pieces: ["ragnarok"],
    side: "left",
  },
];

/** What people can order. `initial` is the big letter behind each card. */
export const drawings = [
  {
    id: "thumbnails",
    initial: "T",
    title: "Thumbnails",
    text: "The wide picture on your game page, with your characters, a scene and room for your logo.",
    note: "16:9, 2560 × 1440",
    colors: { a: "#ff8a3d", b: "#e4201b", c: "#3a0a06", letter: "#ffe2b8", letter2: "#ff5a1f", tint: "#2667c9", deep: "#0a1f4a" },
  },
  {
    id: "icons",
    initial: "I",
    title: "Icons",
    text: "The square people see first while they scroll through games.",
    note: "1:1, 1440x1440",
    colors: { a: "#b6ff2e", b: "#1c8f3d", c: "#061006", letter: "#f0ffce", letter2: "#7bff3a", tint: "#7a3ae0", deep: "#240a4d" },
  },
  {
    id: "faces",
    initial: "F",
    title: "Faces",
    text: "Anime faces for your characters, drawn in layers.",
    note: "Layered, 2D",
    colors: { a: "#2fe0c8", b: "#0e6873", c: "#03191b", letter: "#d5fff6", letter2: "#1fc9b4", tint: "#c92a6b", deep: "#4a0826" },
  },
  {
    id: "interface",
    initial: "U",
    title: "Interface",
    text: "Menus, buttons and frames. The newest thing I do, I made my first one in 2025.",
    note: "Roblox UI",
    colors: { a: "#d63bf0", b: "#6a1be0", c: "#12041f", letter: "#ffd6fb", letter2: "#c12cf0", tint: "#2f9440", deep: "#0a3315" },
  },
  {
    id: "ready-made",
    initial: "R",
    title: "Ready-made",
    text: "Some finished artworks are for sale. Ask me which ones are still available.",
    note: "Finished artworks",
    colors: { a: "#38b6ff", b: "#1d3fd6", c: "#040a20", letter: "#d9f1ff", letter2: "#2c8dff", tint: "#cf5f10", deep: "#521a04" },
  },
] as const;

export const timeline = [
  { year: "2016", text: "Joined Twitter in October." },
  { year: "2020", text: "Gave my last GFX away for free and stopped making it." },
  { year: "2021", text: "Thumbnail and icon for Anime Legends." },
  { year: "2022", text: "Icon for Project Ragnarok." },
  { year: "2023", text: "Three thumbnails for Project Slayers." },
  { year: "2024", text: "Thumbnail for Demon Piece, with a timelapse." },
  { year: "2025", text: "52 commissions in one video, and my first Roblox interface." },
];

export const scenes = {
  second: { tint: "#7b3fdc", deep: "#260c4e", base: "#050505", glowA: "#2a2440", glowB: "#1c2b1a" },
  draw: { tint: "#1a2c30", deep: "#0a1416", base: "#07090b", glowA: "#0e6873", glowB: "#5a2a1c" },
  about: { tint: "#b0552a", deep: "#3a1d16", base: "#061113", glowA: "#0f8593", glowB: "#0e4a55" },
  contact: { tint: "#1a2c30", deep: "#060a0c", base: "#0e0304", glowA: "#ee2a1f", glowB: "#fe7e3c" },
} satisfies Record<string, Scene>;
