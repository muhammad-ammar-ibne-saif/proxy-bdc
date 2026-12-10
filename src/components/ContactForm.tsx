"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buttonClass } from "./Button";

type State = { status: "idle" | "sending" | "done" | "error"; message: string; name: string };

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-paper px-4 text-base text-ink placeholder:text-stone/60 transition-colors hover:border-ink/40 focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/40";

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactForm({ idPrefix = "cf" }: { idPrefix?: string }) {
  const [state, setState] = useState<State>({ status: "idle", message: "", name: "" });
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending", message: "", name: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setState({ status: "error", message: json.error ?? "Something went wrong. Please try again.", name: "" });
        return;
      }

      const first = String(data.name ?? "").split(" ")[0];
      setState({ status: "done", message: "", name: first });
      form.reset();
    } catch {
      setState({
        status: "error",
        message: "We could not send your message. Check your connection and try again.",
        name: "",
      });
    }
  }

  const id = (n: string) => idPrefix + "-" + n;

  return (
    <div className="rounded-[28px] bg-cream p-6 text-ink sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="status"
            className="py-8 text-center"
          >
            <svg viewBox="0 0 64 64" className="mx-auto size-16" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="#F26F21" />
              <motion.path
                d="M20 33l8 8 16-17"
                fill="none"
                stroke="#1B1B1B"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={36}
                initial={{ strokeDashoffset: 36 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </svg>
            <h3 className="mt-6 font-display text-2xl font-bold tracking-tightest">
              Thanks{state.name ? ", " + state.name : ""}. We have your details.
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-stone">
              We will email you to arrange a call about your dealership.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate={false}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor={id("name")}>
                <input id={id("name")} name="name" required autoComplete="name" maxLength={120} className={inputCls} />
              </Field>
              <Field label="Dealership name" htmlFor={id("dealership")}>
                <input
                  id={id("dealership")}
                  name="dealership"
                  required
                  autoComplete="organization"
                  maxLength={160}
                  className={inputCls}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Work email" htmlFor={id("email")}>
                <input
                  id={id("email")}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={160}
                  className={inputCls}
                />
              </Field>
              <Field label="Phone" htmlFor={id("phone")}>
                <input
                  id={id("phone")}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  maxLength={40}
                  className={inputCls}
                />
              </Field>
            </div>

            <Field label="Number of locations" htmlFor={id("locations")}>
              <select id={id("locations")} name="locations" required defaultValue="" className={inputCls}>
                <option value="" disabled>
                  Select one
                </option>
                <option>1 location</option>
                <option>2 to 5 locations</option>
                <option>6 to 10 locations</option>
                <option>More than 10 locations</option>
              </select>
            </Field>

            <Field label="Message (optional)" htmlFor={id("message")}>
              <textarea
                id={id("message")}
                name="message"
                rows={4}
                maxLength={2000}
                placeholder="Which CRM do you use, and where do your leads come from?"
                className={`${inputCls} h-auto resize-y py-3`}
              />
            </Field>

            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor={id("website")}>Leave this field empty</label>
              <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {state.status === "error" && <p className="font-medium text-[#B3261E]">{state.message}</p>}
            </div>

            <button type="submit" disabled={state.status === "sending"} className={buttonClass("primary", "md", "w-full sm:w-auto")}>
              {state.status === "sending" ? "Sending" : "Send message"}
              <span aria-hidden="true" className="size-2 rounded-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="text-sm text-stone">
              By sending this form you agree to our{" "}
              <Link href="/privacy" className="font-semibold underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
