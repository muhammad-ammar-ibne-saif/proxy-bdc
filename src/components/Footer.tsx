import Link from "next/link";
import { Logo } from "./Logo";
import { DevNote } from "./DevNote";
import { LinkedIn } from "./icons";
import { services } from "@/lib/content";
import { nav, site, telHref } from "@/lib/site";

const linkCls = "text-cream/70 transition-colors hover:text-cream";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Link href="/" aria-label="Proxy BDC, home">
            <Logo tone="onDark" size="lg" />
          </Link>
          <p className="mt-6 text-cream/70">
            A remote follow-up team for car dealerships. We call, text and book appointments so your salespeople can
            spend their time with customers.
          </p>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold">Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={"/services/" + s.slug} className={linkCls}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold">Company</h2>
          <ul className="mt-5 space-y-3">
            {nav
              .filter((n) => n.href !== "/services")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/blog" className={linkCls}>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkCls}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold">Contact</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={"mailto:" + site.email} className={linkCls}>
                {site.email}
              </a>
            </li>
            {site.phone ? (
              <li>
                <a href={telHref(site.phone)} className={linkCls}>
                  {site.phone}
                </a>
              </li>
            ) : (
              <li>
                <DevNote>phone number in src/lib/site.ts</DevNote>
              </li>
            )}
            {site.address && <li className="text-cream/70">{site.address}</li>}
            {site.linkedin && (
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Proxy BDC on LinkedIn"
                  className="inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-cream"
                >
                  <LinkedIn className="size-5" />
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="wrap flex flex-col gap-4 py-6 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            {site.registeredDetails ? (
              <p>{site.registeredDetails}</p>
            ) : (
              <DevNote>registered company details in src/lib/site.ts</DevNote>
            )}
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-cream">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cream">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
