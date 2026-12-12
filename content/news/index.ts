import type { ComponentType } from "react";

/**
 * MeteoFlow newsroom.
 *
 * Two kinds of entry:
 *  - "article":  a MeteoFlow-written page at /news/<slug> (body in ./<slug>.mdx)
 *  - "coverage": an external publication about MeteoFlow's journey, listed with a
 *                link to the original only (we never republish third-party text)
 *
 * status "draft"     → never visible in production (404 + excluded from sitemap)
 *                      unless SHOW_DRAFT_CONTENT=true (preview only, noindex).
 * status "published" → public. Change only after approval and fact-checking.
 *
 * See docs/NEWSROOM_GUIDE.md.
 */
export const NEWS_CATEGORIES = [
  "Awards & Recognition",
  "Media Coverage",
  "Corporate Announcements",
  "Partnerships",
  "Events & Engagements",
  "Innovation & Impact",
] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

/** Who is speaking — shown on every entry so readers can tell sources apart. */
export type SourceType = "MeteoFlow announcement" | "Institutional publication" | "Government publication" | "Independent media" | "University publication";

export interface SourceRef {
  organisation: string;
  title: string;
  url: string;
  /** ISO date of the original publication, if confirmed. */
  publishedAt?: string;
  type: SourceType;
}

export interface NewsImage { src: string; alt: string; credit: string; width: number; height: number }

interface Base {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  author: string;
  /** Date MeteoFlow published this entry (ISO). Never back-dated. */
  publishedAt: string;
  location?: string;
  status: "draft" | "published";
  featured?: boolean;
}

export interface NewsArticle extends Base {
  kind: "article";
  sourceType: SourceType;
  /** The original publication this summary is based on, if any. */
  originalSource?: SourceRef;
  additionalSources?: SourceRef[];
  image: NewsImage;
  seoTitle: string;
  seoDescription: string;
  readingMinutes: number;
  /** Media ids from config/media.ts shown in the article's gallery. */
  gallery?: string[];
  /** Object-position for card crops of the featured image. */
  imageFocus?: string;
}

export interface CoverageEntry extends Base {
  kind: "coverage";
  originalSource: SourceRef;
  /** Slug of the MeteoFlow article covering the same milestone, so coverage is never counted twice. */
  relatesTo?: string;
}

export type NewsEntry = NewsArticle | CoverageEntry;

const GMET_URL = "https://www.meteo.gov.gh/news/ghanas-knust-team-wins-meteorological-innovation-challenge-at-denmarks-biggest-tech-summit/";

export const news: NewsEntry[] = [
  {
    kind: "article",
    id: "2026-11-dts-dual-recognition",
    slug: "dual-recognition-digital-tech-summit-2026-copenhagen",
    title: "MeteoFlow Innovation Earns Dual Recognition at Digital Tech Summit 2026 in Copenhagen",
    excerpt:
      "The innovation behind MeteoFlow won the Meteorological Innovation Challenge and was named National Winner in the Young Academics competition of the Next Generation Digital Action programme.",
    category: "Awards & Recognition",
    author: "MeteoFlow Newsroom",
    publishedAt: "2026-12-02",
    location: "Copenhagen, Denmark",
    status: "published",
    featured: true,
    sourceType: "MeteoFlow announcement",
    originalSource: {
      organisation: "Ghana Meteorological Agency (GMet)",
      title: "Ghana’s KNUST Team Wins Meteorological Innovation Challenge at Denmark’s Biggest Tech Summit",
      url: GMET_URL,
      publishedAt: "2026-11-12",
      type: "Institutional publication",
    },
    additionalSources: [
      {
        organisation: "MyJoyOnline",
        title: "KNUST teams win top honours at 2026 Next Generation Digital Action programme in Denmark",
        url: "https://www.myjoyonline.com/knust-teams-win-top-honours-at-2026-next-generation-digital-action-programme-in-denmark/",
        type: "Independent media",
      },
      {
        organisation: "3News",
        title: "KNUST teams win top awards in Denmark as Pure Lube takes GreenTech prize",
        url: "https://3news.com/business/startups/knust-teams-denmark-pure-lube-greentech-challenge",
        type: "Independent media",
      },
      {
        organisation: "YEN.com.gh",
        title: "KNUST Students Win Meteorological Innovation Challenge in Denmark With Weather Platform",
        url: "https://yen.com.gh/education/315683-knust-students-win-meteorological-innovation-challenge-denmark-weather-platform/",
        type: "Independent media",
      },
    ],
    image: {
      src: "/media/ngda-showcase-team.jpg",
      alt: "Three members of the award-winning team give a thumbs up behind a showcase desk with the Challenge Winner certificate, a Young Academics placard naming MeteoFlow as the solution, and flags of Ghana, Denmark, South Africa, Egypt and Kenya.",
      credit: "Photo: MeteoFlow",
      width: 2000,
      height: 1500,
    },
    imageFocus: "50% 45%",
    gallery: ["ngda-certificate", "ngda-national-winner", "ngda-team-ghana", "dts-entrance", "dts-community", "dts-engagement"],
    seoTitle: "Award-Winning Weather Technology: MeteoFlow Recognized at Digital Tech Summit 2026",
    seoDescription:
      "The innovation behind MeteoFlow won the Challenge Winner Award in the Meteorological Innovation Challenge and the National Winner Award (Young Academics) at Next Generation Digital Action, Digital Tech Summit 2026, Copenhagen.",
    readingMinutes: 4,
  },
  {
    kind: "article",
    id: "2026-11-gmet-agm-ambassador",
    slug: "meteoflow-presents-to-danish-ambassador-gmet-agm",
    title: "MeteoFlow Meets Minister Sam George and the Ambassador of Denmark at GMet's 1st Annual General Meeting",
    excerpt:
      "Back in Accra, the team behind MeteoFlow welcomed Hon. Samuel Nartey George and presented the innovation to the Ambassador of Denmark to Ghana at the Ghana Meteorological Agency's first Annual General Meeting.",
    category: "Events & Engagements",
    author: "MeteoFlow Newsroom",
    publishedAt: "2026-12-11",
    location: "Accra, Ghana",
    status: "published",
    sourceType: "MeteoFlow announcement",
    additionalSources: [
      {
        organisation: "Tina News GH",
        title: "Hon. Samuel Nartey George (MP) visits the exhibition stands during GMet's maiden Annual General Meeting",
        url: "https://www.tiktok.com/@tina_news_gh/video/7712186947006958869",
        publishedAt: "2026-11-25",
        type: "Independent media",
      },
      {
        organisation: "MyJoyOnline",
        title: "Sam George challenges GMet to improve forecast accuracy and rebuild public confidence",
        url: "https://www.myjoyonline.com/sam-george-challenges-gmet-to-improve-forecast-accuracy-and-rebuild-public-confidence/",
        publishedAt: "2026-11-25",
        type: "Independent media",
      },
    ],
    image: {
      src: "/media/gmet-agm-feature.jpg",
      alt: "Three moments from the GMet Annual General Meeting: team members presenting on a tablet to a guest, a team member in front of the AGM stage, and greetings with guests.",
      credit: "Photos and video stills: MeteoFlow",
      width: 1600,
      height: 900,
    },
    gallery: ["agm-minister", "agm-ambassador", "agm-group", "agm-stage"],
    seoTitle: "MeteoFlow Meets Minister Sam George and the Ambassador of Denmark at GMet's 1st AGM",
    seoDescription:
      "At the Ghana Meteorological Agency's 1st Annual General Meeting in Accra, the award-winning team behind MeteoFlow met Hon. Samuel Nartey George and presented its innovation to the Ambassador of Denmark to Ghana.",
    readingMinutes: 2,
  },
];

export const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  "dual-recognition-digital-tech-summit-2026-copenhagen": () => import("./dual-recognition-digital-tech-summit-2026-copenhagen.mdx"),
  "meteoflow-presents-to-danish-ambassador-gmet-agm": () => import("./meteoflow-presents-to-danish-ambassador-gmet-agm.mdx"),
};

export function visibleNews(showDrafts: boolean): NewsEntry[] {
  return news
    .filter((n) => n.status === "published" || showDrafts)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.publishedAt.localeCompare(a.publishedAt));
}

export function visibleArticles(showDrafts: boolean): NewsArticle[] {
  return visibleNews(showDrafts).filter((n): n is NewsArticle => n.kind === "article");
}

/** Categories that actually contain visible content — empty categories are never shown. */
export function activeCategories(showDrafts: boolean): NewsCategory[] {
  const used = new Set(visibleNews(showDrafts).map((n) => n.category));
  return NEWS_CATEGORIES.filter((c) => used.has(c));
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
