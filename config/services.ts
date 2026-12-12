/**
 * The three — and only three — MeteoFlow service areas.
 * Descriptions are deliberately high-level: no prototype, screenshots,
 * architecture or implementation detail is published.
 */
export type ServiceSlug = "digitalization" | "weather-communication" | "custom-solutions";

export interface Faq { q: string; a: string }

export interface Service {
  slug: ServiceSlug;
  number: "01" | "02" | "03";
  name: string;
  tagline: string;
  summary: string;
  description: string;
  capabilities: string[];
  outcomes: string[];
  audiences: string[];
  signature?: boolean;
}

export const services: Service[] = [
  {
    slug: "digitalization",
    number: "01",
    name: "Digitalization",
    tagline: "Transforming meteorological operations.",
    summary: "Modern, resilient digital infrastructure that helps weather institutions move from manual, fragmented processes to connected, efficient workflows.",
    description:
      "We help meteorological and climate institutions modernise how observations, records and reports move through their organisations — strengthening existing systems and expertise rather than replacing them.",
    capabilities: [
      "Digital observation and records management",
      "Paper-to-digital transformation and archive digitization",
      "Low-bandwidth and offline-capable digital infrastructure",
      "Data integration and system interoperability",
      "Workflow automation and quality assurance",
      "Institutional dashboards and reporting",
    ],
    outcomes: ["Faster availability of data", "Greater visibility and traceability", "Preserved institutional expertise"],
    audiences: ["Meteorological agencies", "Observation network operators", "Weather data providers", "Research institutions"],
  },
  {
    slug: "weather-communication",
    number: "02",
    name: "Weather Communication & Accessibility",
    tagline: "Weather intelligence in every language, for every community.",
    summary:
      "Inclusive communication technology that turns authorised weather information into localized, multilingual messages — led by voice, so a basic phone is enough.",
    description:
      "Our distinctive focus is localized, multilingual weather communication. We help authorised providers deliver understandable, actionable information through voice calls in local languages, complemented by SMS, messaging apps and accessible formats — reducing barriers of language, literacy and connectivity.",
    capabilities: [
      "Multilingual, local-language voice communication",
      "Scheduled weather briefings and advisories",
      "Dissemination of authorised warnings",
      "SMS and messaging-app delivery",
      "Accessible and sign-language-supported formats",
      "Audience targeting, preferences and delivery insight",
    ],
    outcomes: ["Wider reach for trusted information", "Messages people understand and act on", "Provider attribution preserved"],
    audiences: ["National meteorological services", "Weather data providers", "Telecommunications companies", "Development and humanitarian organisations"],
    signature: true,
  },
  {
    slug: "custom-solutions",
    number: "03",
    name: "Custom Digital Solutions & Technology Consulting",
    tagline: "Engineering solutions for a changing world.",
    summary: "Tailored software, intelligent technology and expert advice for organisations whose decisions depend on weather and climate.",
    description:
      "We work with institutions and technology partners to design, build and implement solutions aligned with their operational requirements, strategic objectives and context — from first conversation to long-term support.",
    capabilities: [
      "Custom weather and climate software",
      "Geospatial applications and decision-support tools",
      "Artificial intelligence solutions with human oversight",
      "Digital transformation and architecture consulting",
      "White-label and regional implementation",
      "Training, capacity building and long-term support",
    ],
    outcomes: ["Solutions that fit real operations", "Capacity that stays with the institution", "One accountable partner"],
    audiences: ["Meteorological institutions", "Climate technology organisations", "Government and public institutions", "Sector organisations (agriculture, energy, water)"],
  },
];

export const serviceFaqs: Faq[] = [
  {
    q: "Does MeteoFlow issue forecasts or warnings?",
    a: "No. Forecasts and official warnings remain the responsibility of authorised meteorological institutions. MeteoFlow provides technology and communication services that strengthen and extend their work, always preserving their attribution and authority.",
  },
  {
    q: "Do institutions need to replace their existing systems?",
    a: "No. Our approach starts from the systems, data formats and procedures an institution already relies on, and connects and modernises them step by step.",
  },
  {
    q: "Which languages can weather messages be delivered in?",
    a: "Each language is introduced only after its content and voice have been validated by fluent speakers and approved by the information provider. We scope language coverage with every partner.",
  },
  {
    q: "How does an engagement begin?",
    a: "With a conversation about your objectives, followed by a focused, jointly defined pilot so value can be demonstrated before any wider rollout.",
  },
];
