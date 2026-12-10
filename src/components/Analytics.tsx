"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buttonClass } from "./Button";

type Consent = "pending" | "unknown" | "granted" | "denied";

const KEY = "proxy-bdc-consent";

export function Analytics({ gaId }: { gaId: string }) {
  const [consent, setConsent] = useState<Consent>("pending");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(KEY);
    } catch {
      saved = null;
    }
    setConsent(saved === "granted" || saved === "denied" ? saved : "unknown");
  }, []);

  function choose(value: "granted" | "denied") {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      return setConsent(value);
    }
    setConsent(value);
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={"https://www.googletagmanager.com/gtag/js?id=" + gaId} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','" +
              gaId +
              "',{anonymize_ip:true});"}
          </Script>
        </>
      )}

      <AnimatePresence>
        {consent === "unknown" && (
          <motion.div
            role="dialog"
            aria-label="Cookie notice"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 z-[60] rounded-2xl bg-ink p-5 text-cream shadow-xl sm:left-auto sm:max-w-sm"
          >
            <p className="text-sm leading-relaxed text-cream/80">
              We use analytics cookies to see which pages help visitors. They only load if you accept.{" "}
              <Link href="/privacy" className="font-semibold text-cream underline underline-offset-2">
                Privacy Policy
              </Link>
            </p>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => choose("granted")} className={buttonClass("primary", "sm")}>
                Accept
              </button>
              <button type="button" onClick={() => choose("denied")} className={buttonClass("outlineLight", "sm")}>
                Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
