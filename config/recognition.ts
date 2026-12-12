/**
 * Verified recognition. Every entry is documented in docs/AWARDS_REGISTRY.md
 * with its evidence. Do not add an award without an authoritative source.
 *
 * Wording rule: the awards were presented to the KNUST student team for the
 * innovation that forms the foundation of MeteoFlow — not to a registered company.
 */
export const RECOGNITION_ARTICLE = "/news/dual-recognition-digital-tech-summit-2026-copenhagen";

export const awards = [
  {
    id: "ngda-2026-challenge-winner",
    title: "Challenge Winner Award",
    competition: "Meteorological Innovation Challenge",
    context: "Next Generation Digital Action · Digital Tech Summit 2026 · Copenhagen, Denmark",
    date: "2026-11",
    recipient: "KNUST student team behind the MeteoFlow innovation",
  },
  {
    id: "ngda-2026-national-winner",
    title: "National Winner Award",
    competition: "Young Academics Competition",
    context: "Next Generation Digital Action 2026 · best-performing Ghanaian team",
    date: "2026-11",
    recipient: "KNUST student team behind the MeteoFlow innovation",
  },
] as const;

export const recognitionFacts = [
  { value: "2", label: "International awards" },
  { value: "4", label: "Competing countries" },
  { value: "Copenhagen", label: "Denmark" },
  { value: "2026", label: "Digital Tech Summit" },
] as const;

/**
 * Institutions referenced ONLY with their documented relationship to the
 * challenge or its coverage. None of them is a MeteoFlow partner. No logos are
 * displayed until usage rights are confirmed.
 */
export const institutions = [
  { name: "Ghana Meteorological Agency (GMet)", relationship: "Challenge Organiser · Official Media Coverage · Institutional Engagement", detail: "Provided the Meteorological Innovation Challenge, published the official report of its results, and hosted the 1st Annual General Meeting at which MeteoFlow presented." },
  { name: "Technical University of Denmark (DTU)", relationship: "Award Certificate Signatory", detail: "Leaders of DTU signed the Challenge Winner certificate." },
  { name: "Danish Meteorological Institute", relationship: "Challenge Co-organiser", detail: "Set the challenge together with GMet and the Embassy of Denmark in Ghana." },
  { name: "Embassy of Denmark in Ghana", relationship: "Challenge Co-organiser · Institutional Engagement", detail: "Co-set the challenge; the Ambassador received a MeteoFlow presentation at GMet's Annual General Meeting." },
  { name: "Ministry of Communication, Digital Technology and Innovations", relationship: "Institutional Engagement", detail: "The Minister, Hon. Samuel Nartey George, met MeteoFlow team members during his tour of the exhibition stands at GMet's Annual General Meeting." },
  { name: "Next Generation Digital Action", relationship: "Programme", detail: "The international programme under which the challenge and the Young Academics competition took place." },
  { name: "Digital Tech Summit 2026", relationship: "Event Recognition", detail: "Copenhagen event at which the finals were held and the awards presented." },
] as const;
