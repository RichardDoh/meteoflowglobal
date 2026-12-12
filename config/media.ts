/**
 * Curated event media — supplied by MeteoFlow and selected for brand value.
 * See docs/MEDIA_SELECTION_REPORT.md for the selection rationale and docs/MEDIA_ASSET_REGISTRY.md
 * for provenance. Captions describe people generally; individuals are not identified
 * unless publicly reported or supplied by MeteoFlow.
 *
 * Photo metadata (GPS/device) was stripped; video audio was removed (ambient sound
 * could not be captioned, and videos must never play with sound unprompted).
 */
export type EngagementId = "ngda" | "dts" | "gmet-agm";

export const ENGAGEMENTS: Record<EngagementId, { name: string; short: string; location: string; date: string; theme: string }> = {
  ngda: {
    name: "Next Generation Digital Action 2026",
    short: "NGDA 2026",
    location: "Copenhagen, Denmark",
    date: "November 2026",
    theme: "International innovation & recognition",
  },
  dts: {
    name: "Digital Tech Summit 2026",
    short: "Digital Tech Summit",
    location: "Copenhagen, Denmark",
    date: "4–5 November 2026",
    theme: "Global technology engagement",
  },
  "gmet-agm": {
    name: "GMet 1st Annual General Meeting",
    short: "GMet AGM",
    location: "Accra, Ghana",
    date: "November 2026",
    theme: "Institutional engagement",
  },
};

interface Base {
  id: string;
  engagement: EngagementId;
  title: string;
  caption: string;
  alt: string;
  /** Display date (only where the capture date is known from the file). */
  date?: string;
  /** CSS object-position that keeps the people in frame when cropped. */
  focus?: string;
  /** Third-party footage: shown with credit and a link to the original. */
  credit?: { label: string; url: string };
}
export interface Photo extends Base { kind: "photo"; src: string; width: number; height: number }
export interface Video extends Base { kind: "video"; src: string; poster: string; width: number; height: number; duration: string }
export type MediaItem = Photo | Video;

export const media: MediaItem[] = [
  {
    kind: "photo",
    id: "ngda-showcase",
    engagement: "ngda",
    src: "/media/ngda-showcase-team.jpg",
    width: 2000,
    height: 1500,
    title: "Challenge Winner at the NGDA showcase",
    caption: "The award-winning team behind MeteoFlow at the Next Generation Digital Action showcase, with the Challenge Winner certificate for the Meteorological Innovation Challenge.",
    alt: "Three members of the award-winning team give a thumbs up behind a showcase desk with the Challenge Winner certificate, a Young Academics placard naming MeteoFlow as the solution, and flags of Ghana, Denmark, South Africa, Egypt and Kenya.",
    date: "5 November 2026",
    focus: "50% 45%",
  },
  {
    kind: "photo",
    id: "ngda-certificate",
    engagement: "ngda",
    src: "/media/ngda-challenge-winner-certificate.jpg",
    width: 2000,
    height: 1867,
    title: "The Challenge Winner certificate",
    caption: "Challenge Winner — “From Observation to Action: Strengthening the Flow of Meteorological Information in Ghana”, a challenge provided by the Ghana Meteorological Agency. Signed by leaders of the Technical University of Denmark.",
    alt: "A framed Next Generation Digital Action 2026 Challenge Winner certificate on a table, with the conference audience and stage in the background.",
    date: "5 November 2026",
    focus: "50% 70%",
  },
  {
    kind: "photo",
    id: "ngda-national-winner",
    engagement: "ngda",
    src: "/media/ngda-national-winner-stage.jpg",
    width: 810,
    height: 1080,
    title: "Named National Winner",
    caption: "On stage in Copenhagen as National Winner — the best-performing Ghanaian team in the Young Academics competition.",
    alt: "The team holds a certificate on stage beneath a screen reading National Winner with the flag of Ghana, accompanied by a presenter.",
    focus: "50% 60%",
  },
  {
    kind: "photo",
    id: "ngda-team-ghana",
    engagement: "ngda",
    src: "/media/ngda-team-ghana-stage.jpg",
    width: 2400,
    height: 1800,
    title: "Team Ghana on stage",
    caption: "Ghana's participants celebrate on stage at Next Generation Digital Action 2026.",
    alt: "A large group of participants poses and celebrates on stage in front of a screen reading Team Ghana, several holding certificates and a Ghanaian flag.",
    date: "5 November 2026",
    focus: "50% 55%",
  },
  {
    kind: "photo",
    id: "dts-entrance",
    engagement: "dts",
    src: "/media/dts-entrance-meteoflow-team.jpg",
    width: 2400,
    height: 1800,
    title: "Arriving at Digital Tech Summit",
    caption: "MeteoFlow team members at the entrance to Digital Tech Summit 2026 in Copenhagen.",
    alt: "Three team members in MeteoFlow T-shirts and event lanyards stand on a cobbled square in front of the Welcome to Digital Tech Summit 2026 banner.",
    date: "4 November 2026",
    focus: "48% 60%",
  },
  {
    kind: "photo",
    id: "dts-community",
    engagement: "dts",
    src: "/media/dts-participants-group.jpg",
    width: 1280,
    height: 853,
    title: "An international innovation community",
    caption: "Participants and organisers gather at Digital Tech Summit 2026 — an international community of young innovators.",
    alt: "A large, joyful group of participants from many countries poses with flags and certificates beneath a Digital Tech Summit backdrop.",
    focus: "50% 50%",
  },
  {
    kind: "photo",
    id: "dts-engagement",
    engagement: "dts",
    src: "/media/dts-visitor-engagement.jpg",
    width: 1080,
    height: 810,
    title: "Conversations at the summit",
    caption: "Introducing MeteoFlow to visitors at Digital Tech Summit 2026.",
    alt: "A team member in a MeteoFlow T-shirt talks with a visitor at a small table beside the Digital Tech Summit 2026 venue map.",
    focus: "60% 50%",
  },
  {
    kind: "video",
    id: "agm-ambassador",
    engagement: "gmet-agm",
    src: "/media/gmet-agm-ambassador-presentation.mp4",
    poster: "/media/gmet-agm-ambassador-presentation-poster.jpg",
    width: 464,
    height: 832,
    duration: "0:11",
    title: "Presenting to the Ambassador of Denmark",
    caption: "MeteoFlow team members present the innovation to the Ambassador of Denmark to Ghana at the Ghana Meteorological Agency's 1st Annual General Meeting in Accra.",
    alt: "Video without sound: team members in MeteoFlow T-shirts show a tablet to a guest in a grey suit, who listens and smiles.",
  },
  {
    kind: "video",
    id: "agm-group",
    engagement: "gmet-agm",
    src: "/media/gmet-agm-group-photograph.mp4",
    poster: "/media/gmet-agm-group-photograph-poster.jpg",
    width: 576,
    height: 1024,
    duration: "0:15",
    title: "Greetings at the GMet AGM",
    caption: "A group photograph and greetings during the Ambassador's visit to the MeteoFlow presentation at the GMet Annual General Meeting.",
    alt: "Video without sound: guests and team members line up for a group photograph, then exchange handshakes.",
  },
  {
    kind: "video",
    id: "agm-minister",
    engagement: "gmet-agm",
    src: "/media/gmet-agm-minister-visit.mp4",
    poster: "/media/gmet-agm-minister-visit-poster.jpg",
    width: 720,
    height: 1280,
    duration: "0:16",
    title: "Meeting Hon. Samuel Nartey George",
    caption: "Hon. Samuel Nartey George (MP), Minister for Communication, Digital Technology and Innovations, meets MeteoFlow team members during his tour of the exhibition stands at GMet's 1st Annual General Meeting.",
    alt: "Video without sound: the Minister's party arrives at the stand and team members in MeteoFlow T-shirts shake hands with him, with the National Winner certificate on display.",
    credit: { label: "Footage: Tina News GH (excerpt)", url: "https://www.tiktok.com/@tina_news_gh/video/7712186947006958869" },
  },
  {
    kind: "photo",
    id: "agm-stage",
    engagement: "gmet-agm",
    src: "/media/gmet-agm-stage.jpg",
    width: 960,
    height: 1280,
    title: "At GMet's 1st Annual General Meeting",
    caption: "At the Ghana Meteorological Agency's 1st Annual General Meeting — “Reflecting on Our Impact, Preparing for the Future: Our Collective Responsibility for Weather and Climate Resilience in National Development”.",
    alt: "A team member in a MeteoFlow T-shirt gives a thumbs up in front of the stage and screens of the 1st Annual General Meeting.",
    focus: "50% 55%",
  },
];

export function getMedia(id: string): MediaItem {
  const m = media.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown media ${id}`);
  return m;
}
export const getPhoto = (id: string) => getMedia(id) as Photo;
export const getVideo = (id: string) => getMedia(id) as Video;
