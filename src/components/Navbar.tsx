"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { nav, site } from "@/lib/site";

const list = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-ink text-cream">
      <div className="wrap flex h-16 items-center justify-between md:h-[72px]">
        <Link href="/" aria-label="Proxy BDC, home" className="shrink-0">
          <Logo tone="onDark" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className="relative py-2 text-[15px] font-medium text-cream/80 transition-colors hover:text-cream aria-[current=page]:text-cream"
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-orange"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="/contact" size="sm" className="hidden sm:inline-flex">
            Book a call
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex size-11 items-center justify-center rounded-full border border-cream/25 md:hidden"
          >
            <span
              className={`absolute h-0.5 w-5 rounded bg-cream transition-transform duration-300 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-cream transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded bg-cream transition-transform duration-300 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink md:hidden"
          >
            <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-10 pt-6">
              <motion.ul variants={list} initial="hidden" animate="show" className="flex flex-col">
                {nav.map((l) => (
                  <motion.li key={l.href} variants={item} className="border-b border-cream/10">
                    <Link
                      href={l.href}
                      className="flex items-center justify-between py-5 font-display text-3xl font-bold tracking-tightest"
                    >
                      {l.label}
                      <span aria-hidden="true" className="size-2.5 rounded-full bg-orange" />
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={item} initial="hidden" animate="show" className="flex flex-col gap-4">
                <ButtonLink href="/contact" className="w-full">
                  Book a call
                </ButtonLink>
                <a href={"mailto:" + site.email} className="text-center text-cream/70">
                  {site.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
