"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

type Step = { title: string; body: string };

type ItemProps = { step: Step; index: number; total: number; progress: MotionValue<number> };

function StepItem({ step, index, total, progress }: ItemProps) {
  const at = total > 1 ? index / (total - 1) : 0;
  const bg = useTransform(progress, [Math.max(at - 0.06, 0), at], ["#F5F2ED", "#F26F21"]);
  const border = useTransform(progress, [Math.max(at - 0.06, 0), at], ["#1B1B1B", "#F26F21"]);

  return (
    <li className="relative flex gap-5 pb-14 last:pb-0 md:gap-7">
      <motion.span
        style={{ backgroundColor: bg, borderColor: border }}
        className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 font-display text-base font-bold md:size-12 md:text-lg"
      >
        {index + 1}
      </motion.span>
      <div className="pt-1 md:pt-2">
        <h3 className="font-display text-2xl font-bold tracking-tightest md:text-3xl">{step.title}</h3>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-stone">{step.body}</p>
      </div>
    </li>
  );
}

export function Steps({ items }: { items: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 -translate-x-1/2 bg-line md:left-6" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute bottom-6 left-5 top-6 w-0.5 origin-top -translate-x-1/2 bg-orange md:left-6"
      />
      {items.map((s, i) => (
        <StepItem key={s.title} step={s} index={i} total={items.length} progress={progress} />
      ))}
    </ol>
  );
}
