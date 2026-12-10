"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "./icons";

const rows = [
  { title: "Lead arrives", text: "Web form: interested in a used SUV, has a car to trade in." },
  { title: "Agent calls", text: "Confirms budget, vehicle and a time that works for the customer." },
  { title: "Text confirms", text: "“Thanks for chatting. You are down for Saturday at 10:30.”" },
  { title: "Visit booked", text: "Saturday, 10:30 AM. Call notes are in your CRM." },
];

export function LeadFeed() {
  const [step, setStep] = useState(1);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setStep(4);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % 7), 1500);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <figure className="relative mx-auto w-full max-w-[460px] lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-14 size-56 rounded-full bg-orange sm:-right-24 sm:size-72 lg:-right-28 lg:-top-20 lg:size-[22rem]"
      />
      <div className="relative z-10 rounded-[28px] bg-cream p-5 text-ink sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inset-0 animate-pulseRing rounded-full bg-orange" />
              <span className="relative size-3 rounded-full bg-orange" />
            </span>
            <p className="font-display text-base font-semibold">Lead activity</p>
          </div>
          <span className="rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold text-stone">Sample</span>
        </div>

        <ol className="mt-7">
          {rows.map((r, i) => {
            const reached = step > i;
            const last = i === rows.length - 1;
            const done = last && step >= 4;

            return (
              <li key={r.title} className="relative flex gap-4 pb-5 last:pb-0">
                {!last && (
                  <>
                    <span aria-hidden="true" className="absolute -bottom-1 left-[7px] top-6 w-px bg-line" />
                    <motion.span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-[7px] top-6 w-px origin-top bg-orange"
                      animate={{ scaleY: step > i + 1 ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </>
                )}

                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-1.5 size-4 shrink-0 rounded-full border-2 transition-colors duration-300 ${
                    reached ? "border-orange bg-orange" : "border-line bg-cream"
                  }`}
                />

                <motion.div
                  animate={{ opacity: reached ? 1 : 0.3 }}
                  transition={{ duration: 0.4 }}
                  className={`min-w-0 flex-1 rounded-2xl transition-colors duration-500 ${
                    done ? "-mt-1 bg-orange px-4 py-3" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <p className="font-display font-semibold">{r.title}</p>
                    {done && <Check className="size-4" />}
                  </div>
                  <p className={`mt-1 text-sm leading-snug ${done ? "text-ink" : "text-stone"}`}>{r.text}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="relative z-10 mt-4 text-center text-xs text-cream/60 lg:text-left">
        Illustration of a typical flow. Not a real customer.
      </figcaption>
    </figure>
  );
}
