export const site = {
  name: "Proxy BDC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://proxybdc.com",
  email: "hello@proxybdc.com",
  phone: "",
  address: "",
  registeredDetails: "",
  linkedin: "",
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  description:
    "Proxy BDC is an outsourced business development center for car dealerships. Remote agents follow up on every lead, book appointments and re-engage past customers.",
  team: [] as { name: string; role: string; bio: string }[],
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function telHref(phone: string) {
  return "tel:" + phone.replace(/[^+\d]/g, "");
}
