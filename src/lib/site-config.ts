/**
 * Central site configuration.
 *
 * Edit this file (or override the NEXT_PUBLIC_* variables below) to turn the
 * boilerplate into your own matching site. Keep it as the single source of
 * truth for branding, metadata, vocabulary and default currencies.
 */

export interface SiteConfig {
  /** Full site name, used in titles, legal pages and headings. */
  name: string;
  /** Short name, used where space is limited. */
  shortName: string;
  /** Bare domain without protocol, used for analytics and docs. */
  domain: string;
  /** Absolute URL without trailing slash, used for metadata/OpenGraph. */
  url: string;
  /** Default meta description. */
  description: string;
  /** Short marketing tagline. */
  tagline: string;
  /** OpenGraph locale (e.g. "en_US", "fr_FR"). */
  locale: string;
  /** HTML lang attribute (e.g. "en", "fr"). */
  language: string;
  logo: {
    /** First part of the wordmark. */
    text: string;
    /** Highlighted second part of the wordmark. */
    accent: string;
    /** Optional path to an image logo in /public. When null, the wordmark is used. */
    image: string | null;
  };
  /** Default OpenGraph image in /public. */
  ogImage: string;
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    text: string;
    background: string;
  };
  /** Vocabulary for the people who offer services. */
  provider: {
    singular: string;
    plural: string;
    label: string;
  };
  /** Vocabulary for the people or organisations looking for services. */
  client: {
    singular: string;
    plural: string;
    label: string;
  };
  /** Vocabulary for published listings. */
  offer: {
    singular: string;
    plural: string;
    label: string;
  };
  /** Default currency for new offers. */
  currency: string;
  /** Currencies selectable on offers. */
  currencies: string[];
  links: {
    /** Repository or issue tracker URL (leave empty to hide the link). */
    github: string;
    /** Contact URL (leave empty to hide the link). */
    contact: string;
  };
  analytics: {
    /** Set to true and fill the fields below to enable Plausible analytics. */
    enabled: boolean;
    domain: string;
    scriptSrc: string;
  };
}

export const siteConfig: SiteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "Matching Boilerplate",
  shortName: "Matching",
  domain: process.env.NEXT_PUBLIC_SITE_DOMAIN ?? "example.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ??
    "A boilerplate for building matching and marketplace sites: offers, public profiles, search and passwordless authentication.",
  tagline: "Connecting providers with clients",
  locale: "en_US",
  language: "en",
  logo: {
    text: "Matching",
    accent: "Boilerplate",
    image: null,
  },
  ogImage: "/jannis-brandt-4mHaSX8zvJI-unsplash.jpg",
  colors: {
    primary: "#2563EB",
    primaryLight: "#93C5FD",
    primaryDark: "#1D4ED8",
    text: "#171717",
    background: "#FFFFFF",
  },
  provider: {
    singular: "provider",
    plural: "providers",
    label: "Providers",
  },
  client: {
    singular: "client",
    plural: "clients",
    label: "Clients",
  },
  offer: {
    singular: "offer",
    plural: "offers",
    label: "Offers",
  },
  currency: "EUR",
  currencies: ["USD", "EUR", "DZD"],
  links: {
    github: "",
    contact: "",
  },
  analytics: {
    enabled: false,
    domain: "",
    scriptSrc: "",
  },
};
