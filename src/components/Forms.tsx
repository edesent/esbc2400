"use client";

import { useMemo, useState } from "react";
import { nextDays, weekly } from "@/lib/site";
import Phone from "./Phone";
import { useForm } from "./useFormToken";

function Sent({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-navy p-8 text-white sm:p-10" role="status">
      <p className="display text-5xl text-gold-bright sm:text-6xl">{title}</p>
      <p className="mt-4 text-lg text-white/85">{body}</p>
    </div>
  );
}

function Honeypot() {
  return (
    <div className="absolute -left-[9999px]" aria-hidden>
      <label>
        Company <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function ErrorNote({ error }: { error: string }) {
  return (
    <p role="alert" className="rounded-xl bg-red/10 p-4 font-medium text-red-deep ring-1 ring-red/40 sm:col-span-2">
      {error} <Phone className="font-bold underline" fallback="" />
    </p>
  );
}

function fields(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form).entries());
}

function Choice({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { id: string; label: string; hint?: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={`rounded-xl px-4 py-3 text-left font-semibold transition ${
            value === o.id ? "bg-navy text-white shadow-lg" : "bg-white ring-1 ring-inset ring-navy/20 hover:ring-navy/50"
          }`}
        >
          {o.label}
          {o.hint && (
            <span className={`mt-0.5 block text-sm font-normal ${value === o.id ? "text-white/70" : "text-ink/55"}`}>
              {o.hint}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

const services = weekly.map((w) => ({
  id: w.name.toLowerCase().replace(/\s+/g, "-"),
  label: w.name,
  hint: `${w.day}s · ${w.time}`,
  weekday: w.weekday,
}));

/** "We're coming." */
export function VisitForm() {
  const { submit, status, error } = useForm("visit");
  const [service, setService] = useState(services[1].id);
  const chosen = services.find((s) => s.id === service) ?? services[1];
  const days = useMemo(() => nextDays(chosen.weekday, 4), [chosen.weekday]);

  if (status === "sent")
    return (
      <Sent
        title="We'll see you at the Star!"
        body="Someone will be watching for you at the Family Life Center on 24th Street. Look for the green building with the gold stars."
      />
    );

  return (
    <form
      className="relative grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit({ ...fields(e.currentTarget), service: `${chosen.label} (${chosen.hint})` });
      }}
    >
      <div className="sm:col-span-2">
        <label htmlFor="v-name" className="label">
          Your name
        </label>
        <input id="v-name" name="name" required className="field" autoComplete="name" />
      </div>
      <div className="sm:col-span-2">
        <span className="label">What are you coming to?</span>
        <Choice name="What are you coming to?" options={services} value={service} onChange={setService} />
      </div>
      <div>
        <label htmlFor="v-day" className="label">
          Which day?
        </label>
        <select id="v-day" name="day" className="field" key={chosen.weekday} defaultValue={days[0].value}>
          {days.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="v-party" className="label">
          How many coming?
        </label>
        <select id="v-party" name="party" className="field" defaultValue="1">
          {["1", "2", "3", "4", "5", "6", "7", "8+"].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-contact" className="label">
          Phone or email (so we can say hello)
        </label>
        <input id="v-contact" name="contact" className="field" autoComplete="email" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-note" className="label">
          Anything we should know? (optional)
        </label>
        <textarea id="v-note" name="note" rows={3} className="field" />
      </div>
      <label className="flex items-center gap-3 sm:col-span-2">
        <input type="checkbox" name="kids" className="h-5 w-5 accent-[var(--navy)]" />
        I’m bringing kids
      </label>
      <Honeypot />
      {status === "error" && <ErrorNote error={error} />}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-red w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "We’re coming"}
        </button>
      </div>
    </form>
  );
}

const eventTypes = [
  "Wedding & reception",
  "Funeral or memorial",
  "Repast",
  "Funeral and repast",
  "Banquet",
  "Conference or meeting",
  "Rehearsal dinner",
  "Something else",
];

/** Family Life Center rental inquiry. */
export function RentalForm() {
  const { submit, status, error } = useForm("rental");
  const today = new Date().toLocaleDateString("en-CA");

  if (status === "sent")
    return (
      <Sent
        title="Request received."
        body="Thank you. Someone from Eastern Star will reach out about your date and send you the rental contract."
      />
    );

  return (
    <form
      className="relative grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit(fields(e.currentTarget));
      }}
    >
      <div>
        <label htmlFor="r-name" className="label">
          Your name
        </label>
        <input id="r-name" name="name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="r-contact" className="label">
          Phone or email
        </label>
        <input id="r-contact" name="contact" required className="field" />
      </div>
      <div>
        <label htmlFor="r-event" className="label">
          Type of event
        </label>
        <select id="r-event" name="event" className="field" defaultValue={eventTypes[0]}>
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="r-date" className="label">
            Date
          </label>
          <input id="r-date" name="date" type="date" min={today} className="field" />
        </div>
        <div>
          <label htmlFor="r-guests" className="label">
            Guests
          </label>
          <input id="r-guests" name="guests" type="number" min={1} max={465} inputMode="numeric" className="field" />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="r-note" className="label">
          Tell us about it (optional)
        </label>
        <textarea
          id="r-note"
          name="note"
          rows={3}
          className="field"
          placeholder="Times, setup you need, or extras like the sound system or monitors"
        />
      </div>
      <Honeypot />
      {status === "error" && <ErrorNote error={error} />}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-red w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Check my date"}
        </button>
      </div>
    </form>
  );
}

const topics = [
  "Planning a visit",
  "Talking with Pastor Moses",
  "Renting the Family Life Center",
  "Outreach & volunteering",
  "Joining the church",
  "Something else",
];

export function ContactForm() {
  const { submit, status, error } = useForm("contact");

  if (status === "sent")
    return <Sent title="Message sent." body="Thank you for reaching out. Someone from Eastern Star will get back to you soon." />;

  return (
    <form
      className="relative grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit(fields(e.currentTarget));
      }}
    >
      <div className="sm:col-span-2">
        <label htmlFor="c-name" className="label">
          Your name
        </label>
        <input id="c-name" name="name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="c-email" className="label">
          Email
        </label>
        <input id="c-email" name="email" type="email" className="field" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="c-phone" className="label">
          Phone
        </label>
        <input id="c-phone" name="phone" type="tel" className="field" autoComplete="tel" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-topic" className="label">
          What’s it about?
        </label>
        <select id="c-topic" name="topic" className="field" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">
          Message
        </label>
        <textarea id="c-message" name="message" rows={5} required className="field" />
      </div>
      <Honeypot />
      {status === "error" && <ErrorNote error={error} />}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-navy" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

export function PrayerForm() {
  const { submit, status, error } = useForm("prayer");

  if (status === "sent")
    return <Sent title="We're praying." body="Your request reached the church. You are not walking through this alone." />;

  return (
    <form
      className="relative grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(fields(e.currentTarget));
      }}
    >
      <div>
        <label htmlFor="p-request" className="label">
          How can we pray for you?
        </label>
        <textarea id="p-request" name="request" rows={5} required className="field" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="p-name" className="label">
            Name (optional)
          </label>
          <input id="p-name" name="name" className="field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="p-contact" className="label">
            Phone or email (optional)
          </label>
          <input id="p-contact" name="contact" className="field" />
        </div>
      </div>
      <label className="flex items-center gap-3">
        <input type="checkbox" name="confidential" className="h-5 w-5 accent-[var(--navy)]" />
        Keep this between me and the pastor
      </label>
      <label className="flex items-center gap-3">
        <input type="checkbox" name="wantsCall" className="h-5 w-5 accent-[var(--navy)]" />
        I’d like someone to call me
      </label>
      <Honeypot />
      {status === "error" && <ErrorNote error={error} />}
      <div>
        <button type="submit" className="btn btn-navy" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send prayer request"}
        </button>
      </div>
    </form>
  );
}
