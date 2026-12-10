"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "./icons";

type Item = { q: string; a: string };

export function Faq({ items, dark = false }: { items: Item[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const rule = dark ? "border-cream/15" : "border-ink/15";
  const muted = dark ? "text-cream/70" : "text-stone";

  return (
    <div className={`border-t ${rule}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`border-b ${rule}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={"faq-panel-" + i}
                id={"faq-button-" + i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold tracking-tight md:text-xl"
              >
                {item.q}
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-orange bg-orange text-ink"
                      : dark
                        ? "border-cream/30"
                        : "border-ink/30"
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <motion.div
              id={"faq-panel-" + i}
              role="region"
              aria-labelledby={"faq-button-" + i}
              initial={false}
              animate={
                isOpen
                  ? { height: "auto", opacity: 1, visibility: "visible" }
                  : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className={`max-w-2xl pb-7 text-lg leading-relaxed ${muted}`}>{item.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
