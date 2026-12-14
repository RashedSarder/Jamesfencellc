/**
 * Every business fact shown on the site lives here. Change it once, it updates
 * everywhere (pages, metadata, structured data, emails). Sources are recorded in
 * the README; anything not confirmed there should stay off the site.
 */
export const business = {
  name: "James Construction and Fencing",
  legalName: "James Construction & Fencing LLC",
  email: "jamesfencellc@gmail.com",
  /** Primary number: the business's Facebook page and BBB profile. */
  phone: { display: "(573) 979-8585", e164: "+15739798585" },
  /** Also listed for this business by BBB, Google and Yelp. Set to null to hide. */
  altPhone: { display: "(573) 803-8931", e164: "+15738038931" } as {
    display: string;
    e164: string;
  } | null,
  address: {
    street: "21367 State Highway 177",
    city: "Jackson",
    state: "MO",
    zip: "63755",
  },
  serviceArea: "southeast Missouri and southern Illinois",
  facebookUrl: "https://www.facebook.com/jamesfencing/",
  facebookReviewsUrl: "https://www.facebook.com/jamesfencing/reviews",
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.state} ${business.address.zip}`;

const mapQuery = encodeURIComponent(`James Construction and Fencing, ${fullAddress}`);

export const links = {
  tel: `tel:${business.phone.e164}`,
  email: `mailto:${business.email}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  googleListing: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
};

export const navItems = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why us" },
  { href: "#gallery", label: "Our work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#service-area", label: "Service area" },
  { href: "#contact", label: "Contact" },
] as const;

/** Public origin of the deployed site, without a trailing slash. */
export function siteUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : null;
}
