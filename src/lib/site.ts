// Single source of truth for sitewide facts used in metadata, JSON-LD, and
// click-to-call UI. Change the city, phone, or URL here and it propagates
// everywhere. Values are taken from content already crawled from the live
// site — nothing here is invented. See SEO_CHANGES.md for open questions.

export const SITE = {
  name: "xTend Yourself Hair Salon",
  shortName: "xTend Yourself",
  // The old site's own content is inconsistent: page <title>s say "Phoenix AZ" /
  // "Cave Creek AZ" / "Scottsdale" depending on the page, but every on-page H1
  // and the footer/about copy says "Cave Creek, AZ". We default to the H1 value.
  // TODO(client): confirm the salon's actual current city before launch.
  city: "Cave Creek",
  region: "AZ",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://xtendyourself.netlify.app").replace(/\/$/, ""),
  phone: "480-207-9996",
  phoneE164: "+14802079996",
  textNumber: "516-816-6452",
  textE164: "+15168166452",
  note: "By Appointment Only",
  facebook: "https://www.facebook.com/xtendyourselfsalon/",
  instagram: "https://www.instagram.com/xtendyourself/",
  defaultDescription:
    "xTend Yourself Hair Salon in Cave Creek, AZ — hair extensions, hair color, and complimentary services for cancer patients. By appointment only. Call or text to book.",
  // No street address, posted hours, or geo-coordinates were ever found on the
  // live site (it's an appointment-only private studio). Do not invent these —
  // JSON-LD below omits address/geo/openingHours until the client supplies them.
} as const;

export const CITY = SITE.city;

export const siteInfo = {
  phone: SITE.phone,
  phoneTel: SITE.phoneE164,
  text: SITE.textNumber,
  textSms: SITE.textE164,
  note: SITE.note,
  facebook: SITE.facebook,
  instagram: SITE.instagram,
  city: `${SITE.city}, ${SITE.region}`,
};
