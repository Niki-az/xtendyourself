export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Salon Services",
    href: "/salon-services",
    children: [
      { label: "A La Carte Salon Services", href: "/a-la-carte-salon-services" },
      { label: "Salon Packages", href: "/salon-packages" },
      { label: "Hair Color Services", href: "/salon-services/hair-color-services" },
      { label: "Cancer Patient Hair Services", href: "/salon-services/cancer-patient-hair-services" },
    ],
  },
  {
    label: "Hair Extension Prices",
    href: "/salon-services/hair-extension-prices",
    children: [
      { label: "Strand by Strand Hair Extensions", href: "/salon-services/strand-by-strand-hair-extensions" },
      { label: "Hair Restore System", href: "/salon-services/hair-restore-system" },
      { label: "Xtend it After Chemo!", href: "/salon-services/xtend-after-chemo" },
    ],
  },
  { label: "Beauty Gallery", href: "/beauty-gallery" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Testimonials", href: "/about/testimonials" },
      { label: "Beauty Blog", href: "/about/beauty-blog" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const CITY = "Cave Creek";

export const siteInfo = {
  phone: "480-207-9996",
  phoneTel: "+14802079996",
  text: "516-816-6452",
  textSms: "+15168166452",
  note: "By Appointment Only",
  facebook: "https://www.facebook.com/xtendyourselfsalon/",
  instagram: "https://www.instagram.com/xtendyourself/",
  city: `${CITY}, AZ`,
};
