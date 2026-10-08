import type { Metadata } from "next";
import Image from "next/image";
import { VisitForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import Star from "@/components/Star";
import { church, feeding, places, radio, weekly } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan a Visit",
  description:
    "Sunday School 9:30 am and morning worship 11 am at the Dr. Alex J. Moses Sr. Family Life Center, 824 S. 24th Street, Louisville. Wednesday Bible Study 6 pm, Thursday prayer 6:30 pm.",
};

const expect = [
  {
    title: "Come as you are",
    body: "Eastern Star is open to worshippers of all ages and backgrounds. Our doors are open to every soul seeking Jesus.",
  },
  {
    title: "Worship & the Word",
    body: "Morning worship begins at 11. We come together seeking to deepen our connection to God, understand the teachings of Christ, and grow a more vibrant faith.",
  },
  {
    title: "Sunday School first",
    body: "Sunday School runs from 9:30 to 10:30 in the same building, an hour in the Word before worship begins.",
  },
  {
    title: "Stay for supper on Wednesday",
    body: "There is a fellowship meal at 5:30 before Wednesday Bible Study at 6. Come hungry.",
  },
];

export default function Visit() {
  return (
    <>
      <PageHead
        eyebrow="Plan a visit"
        title={
          <>
            We want to see <span className="text-gold-bright">you</span>
          </>
        }
        intro="Everything you need for your first Sunday at Eastern Star: when, where, and what to expect."
        photo="/photos/hall-stage.webp"
        alt="The Family Life Center sanctuary with the Eastern Star logo behind the stage"
      />

      <section id="week" className="scroll-mt-24 bg-cream">
        <div className="wrap py-20 sm:py-24">
          <p className="eyebrow text-red">Join us weekly</p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">When we gather</h2>
          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)]">
            {weekly.map((w) => (
              <div key={w.name} className="grid gap-1 border-b border-navy/10 px-6 py-6 sm:grid-cols-[10rem_12rem_1fr] sm:items-center sm:gap-6 sm:px-8">
                <p className="font-display text-lg font-bold uppercase tracking-[0.16em] text-red">{w.day}</p>
                <p className="display text-5xl text-navy-deep">{w.time}</p>
                <div>
                  <p className="font-display text-2xl font-bold uppercase">{w.name}</p>
                  <p className="text-ink/70">{w.note}</p>
                </div>
              </div>
            ))}
            <div className="grid gap-1 border-b border-navy/10 bg-green px-6 py-6 text-white sm:grid-cols-[10rem_12rem_1fr] sm:items-center sm:gap-6 sm:px-8">
              <p className="font-display text-lg font-bold uppercase tracking-[0.16em] text-gold-bright">Wednesday</p>
              <p className="display text-5xl">12 noon</p>
              <div>
                <p className="font-display text-2xl font-bold uppercase">{feeding.name}</p>
                <p className="text-white/80">Every Wednesday, and the 1st & 3rd Saturday of each month</p>
              </div>
            </div>
            <div className="grid gap-1 bg-navy-deep px-6 py-6 text-white sm:grid-cols-[10rem_12rem_1fr] sm:items-center sm:gap-6 sm:px-8">
              <p className="font-display text-lg font-bold uppercase tracking-[0.16em] text-gold-bright">Sunday</p>
              <p className="display text-5xl">8:00 am</p>
              <div>
                <p className="font-display text-2xl font-bold uppercase">On the radio</p>
                <p className="text-white/75">{radio.stations.map((s) => s.name).join(" & ")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap py-20 sm:py-24">
          <p className="eyebrow text-red">Where to go</p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">Two buildings, one church</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-2xl bg-green text-white">
              <div className="relative aspect-[16/9]">
                <Image src="/photos/flc-wide.webp" alt="The Family Life Center and its parking lot on 24th Street" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 sm:p-9">
                <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.18em] text-gold-bright">
                  <Star className="h-4 w-4" /> Our fellowship hall · all services
                </p>
                <h3 className="display mt-3 text-4xl">{places.flc.name}</h3>
                <p className="mt-2 text-xl">
                  {places.flc.street}, {church.city}, {church.stateCode} {church.zip}
                </p>
                <p className="mt-3 text-white/85">The green building with the gold stars on the front.</p>
                <a href={places.flc.mapsUrl} className="btn btn-gold mt-6" rel="noopener">
                  Directions
                </a>
              </div>
            </article>
            <article className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)]">
              <div className="relative aspect-[16/9]">
                <Image src="/photos/church-golden.webp" alt="The brick Eastern Star Baptist Church on Howard Street" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 sm:p-9">
                <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-red">Rented to {places.annex.tenant}</p>
                <h3 className="display mt-3 text-4xl text-navy-deep">The church on Howard Street</h3>
                <p className="mt-2 text-xl">
                  {places.annex.street}, {church.city}, {church.stateCode} {church.zip}
                </p>
                <p className="mt-3 text-ink/70">
                  Eastern Star’s brick church, now home to {places.annex.tenant}. Looking for Eastern Star’s services? Head
                  to the fellowship hall on 24th Street.
                </p>
                <a href={places.annex.mapsUrl} className="btn btn-line mt-6" rel="noopener">
                  Directions
                </a>
              </div>
            </article>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-navy/10">
            <iframe
              src={places.flc.embed}
              title="Map to the Family Life Center, 824 S. 24th Street"
              loading="lazy"
              className="h-[22rem] w-full"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="bg-navy-deep text-white">
        <div className="wrap py-20 sm:py-24">
          <p className="eyebrow text-gold-bright">Your first Sunday</p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)]">What to expect</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expect.map((e, n) => (
              <div key={e.title} className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10" data-reveal={n}>
                <Star className="h-7 w-7 text-gold-bright" />
                <h3 className="display mt-4 text-3xl">{e.title}</h3>
                <p className="mt-2 text-white/80">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plan" className="scroll-mt-24 bg-cream">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-red">Let us know you’re coming</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">Plan your visit</h2>
            <p className="mt-5 text-lg text-ink/80">
              Tell us when you’re coming and we’ll be looking for you. Rather talk to someone? Call the church at{" "}
              <Phone className="font-semibold text-red underline" fallback="the number below" />.
            </p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/photos/family.webp" alt="A mother and daughter smiling together at church" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)] sm:p-10">
            <VisitForm />
          </div>
        </div>
      </section>
    </>
  );
}
