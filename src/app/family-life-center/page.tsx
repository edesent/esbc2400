import type { Metadata } from "next";
import Image from "next/image";
import { RentalForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import Star from "@/components/Star";
import { places, rental } from "@/lib/site";

export const metadata: Metadata = {
  title: "Family Life Center Rental",
  description:
    "Rent the Dr. Alex J. Moses Sr. Family Life Center, 824 S. 24th Street, Louisville: 6,011 sq ft, up to 465 guests. Weddings, funerals and repasts, banquets, conferences and meetings.",
};

export default function FamilyLifeCenter() {
  return (
    <>
      <PageHead
        eyebrow={`${places.flc.street} · Louisville`}
        title={
          <>
            Reserve the <span className="text-gold-bright">Family Life Center</span>
          </>
        }
        intro={`The ${places.flc.name}: ${rental.squareFeet} square feet with room for up to ${rental.capacity} guests, for your banquets, conferences, weddings, receptions, repasts and meetings.`}
        photo="/photos/hall-chairs.webp"
        alt="The Family Life Center hall with rows of chairs"
      />

      <section className="bg-paper">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow text-red">Rental prices · effective {rental.effective}</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">Prices</h2>
            <ul className="mt-8 divide-y divide-navy/10 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)]">
              {rental.prices.map((p) => (
                <li key={p.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 px-6 py-5 sm:grid-cols-[8.5rem_1fr] sm:px-8">
                  <span className="display text-4xl text-red sm:text-5xl">{p.price}</span>
                  <span>
                    <span className="block font-display text-xl font-bold uppercase sm:text-2xl">{p.name}</span>
                    <span className="text-ink/70">{p.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-cream p-5 text-ink/85">{rental.deposit}</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-green p-7 text-white">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-gold-bright">Comes standard</p>
              <ul className="mt-4 space-y-2.5">
                {rental.included.map((i) => (
                  <li key={i} className="flex gap-3">
                    <Star className="mt-1 h-4 w-4 shrink-0 text-gold-bright" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-7 ring-1 ring-navy/10">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-red">Available at extra cost</p>
              <ul className="mt-4 space-y-2 text-ink/80">
                {rental.extras.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-navy-deep p-7 text-white">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-gold-bright">House rules</p>
              <ul className="mt-4 space-y-3 text-white/85">
                {rental.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-16">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["/photos/hall-wide.webp", "The hall set with rows of chairs"],
              ["/photos/hall-stage.webp", "The stage end of the hall with screens on the walls"],
              ["/photos/hall-kitchen.webp", "The kitchen"],
              ["/photos/flc-front.webp", "The side entrance at 824"],
            ].map(([src, alt]) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-24 bg-paper">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-red">Check your date</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">Book the hall</h2>
            <p className="mt-5 text-lg text-ink/80">
              Send your date and we’ll get back to you with availability and the rental contract. Or call:
            </p>
            <ul className="mt-6 space-y-4">
              <li>
                <span className="block font-display text-sm font-bold uppercase tracking-[0.18em] text-ink/60">The church</span>
                <Phone className="font-display text-3xl font-bold text-navy-deep hover:text-red" />
              </li>
              {rental.contacts.map((c) => (
                <li key={c.name}>
                  <span className="block font-display text-sm font-bold uppercase tracking-[0.18em] text-ink/60">{c.name}</span>
                  <Phone b64={c.phoneB64} fallback={`Call ${c.name.split(" ")[1]}`} className="font-display text-3xl font-bold text-navy-deep hover:text-red" />
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink/70">You can also message us on Facebook.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)] sm:p-10">
            <RentalForm />
          </div>
        </div>
      </section>
    </>
  );
}
