export interface NavLink { label: string; href: string }

/** Exactly six primary pages. */
export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "News & Media", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "News & Media", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Digitalization", href: "/services#digitalization" },
    { label: "Weather Communication & Accessibility", href: "/services#weather-communication" },
    { label: "Custom Digital Solutions & Technology Consulting", href: "/services#custom-solutions" },
  ],
  Collaborate: [
    { label: "Partnerships", href: "/partnerships" },
    { label: "Strategic partnership enquiries", href: "/contact?enquiry=partnership#enquiry" },
    { label: "Investment opportunities", href: "/contact?enquiry=investment#enquiry" },
  ],
} as const;
