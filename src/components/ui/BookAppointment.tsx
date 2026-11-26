"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CalendarCheck, Mail } from "lucide-react";
import { contact } from "@/content/profile";
import WhatsAppIcon from "./WhatsAppIcon";

const times = ["Morning (10am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 7pm)"];
const purposes = ["Internship opportunity", "Job / career conversation", "Collaboration", "Networking", "Something else"];

const field =
  "w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none transition-colors focus:border-white focus:bg-white/15 [color-scheme:dark]";

/**
 * Appointment request: the site is static, so the visitor's choices are sent to Brhampal as a
 * pre-filled WhatsApp message (or email), and the time is confirmed there.
 */
export default function BookAppointment() {
  const [today, setToday] = useState<string>();
  const [form, setForm] = useState({ name: "", date: "", time: times[0], purpose: purposes[0], note: "" });

  // Set after mount so the static HTML never bakes in the build date.
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const message = () => {
    const date = form.date
      ? new Date(`${form.date}T00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      : "Flexible";
    return [
      `Hi Brhampal, I'd like to book an appointment.`,
      ``,
      `Name: ${form.name.trim()}`,
      `Purpose: ${form.purpose}`,
      `Preferred date: ${date}`,
      `Preferred time: ${form.time}`,
      ...(form.note.trim() ? [`Note: ${form.note.trim()}`] : []),
    ].join("\n");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  };

  const emailHref = () =>
    `mailto:${contact.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(message())}`;

  return (
    <div
      id="book"
      className="relative isolate scroll-mt-28 overflow-hidden rounded-[2rem] bg-electric p-7 text-white shadow-[0_40px_120px_-30px_rgba(52,96,255,0.7)] ring-1 ring-white/20 sm:p-10 lg:p-12"
    >
      <div aria-hidden="true" className="absolute -top-32 -right-20 -z-10 size-96 rounded-full bg-white/20 blur-[100px]" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-20 -z-10 size-96 rounded-full bg-[#6b4dff]/50 blur-[100px]" />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-electric">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-electric" />
              <span className="relative size-2 rounded-full bg-electric" />
            </span>
            Open for meetings
          </span>
          <h3 className="mt-6 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Book an <span className="serif-accent font-normal">Appointment</span>
          </h3>
          <p className="mt-5 max-w-sm leading-relaxed text-white/80">
            Pick a day and time that suits you. Your request opens on WhatsApp, and I&rsquo;ll confirm the slot with you there.
          </p>
          <CalendarCheck aria-hidden="true" strokeWidth={1} className="mt-10 hidden size-24 text-white/25 lg:block" />
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <label className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/75">Your name</span>
            <input required autoComplete="name" value={form.name} onChange={set("name")} placeholder="Full name" className={field} />
          </label>
          <label>
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/75">Preferred date</span>
            <input type="date" min={today} value={form.date} onChange={set("date")} className={field} />
          </label>
          <label>
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/75">Preferred time</span>
            <select value={form.time} onChange={set("time")} className={field}>
              {times.map((t) => (
                <option key={t} className="bg-midnight">
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/75">Purpose</span>
            <select value={form.purpose} onChange={set("purpose")} className={field}>
              {purposes.map((p) => (
                <option key={p} className="bg-midnight">
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-white/75">
              Note <span className="normal-case tracking-normal text-white/50">(optional)</span>
            </span>
            <textarea rows={2} value={form.note} onChange={set("note")} placeholder="Anything I should know beforehand" className={`${field} resize-none`} />
          </label>

          <div className="mt-2 flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" className="btn group bg-white text-midnight hover:bg-midnight hover:text-white">
              <WhatsAppIcon className="size-4" />
              Request on WhatsApp
            </button>
            <a
              href={emailHref()}
              onClick={(e) => {
                if (!(e.currentTarget.closest("form") as HTMLFormElement).reportValidity()) e.preventDefault();
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              or send by email
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
