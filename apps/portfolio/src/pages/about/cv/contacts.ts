import {
  CONTACT_EMAIL,
  CONTACT_GITHUB,
  CONTACT_LINKEDIN,
} from "@/pages/contact/contactConfig";

export type ContactLink = {
  label: string;
  /** Visible value (e.g. "ivan@example.com" or "@IvanNavin"). */
  value: string;
  /** Anchor href; mailto: or full URL. */
  href: string;
  icon: string;
};

export const CV_CONTACTS: ContactLink[] = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: "✉️",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/holovkoivan",
    href: CONTACT_LINKEDIN,
    icon: "💼",
  },
  {
    label: "GitHub",
    value: "github.com/IvanNavin",
    href: CONTACT_GITHUB,
    icon: "🐙",
  },
  {
    label: "Location",
    value: "Burgas, Bulgaria · Remote",
    href: "",
    icon: "📍",
  },
];
