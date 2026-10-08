import type { Metadata } from "next";
import { ContactForm, PrayerForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import { church, places } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Prayer",
  description: "Contact Eastern Star Missionary Baptist Church in Louisville, or send a prayer request.",
};

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact us"
        title={
          <>
            We’d love to <span className="text-gold-bright">hear from you</span>
          </>
        }
        intro="Contact us to find out more about our church and the ministries we provide, or about becoming part of Eastern Star."
        photo="/photos/congregation-seated.webp"
        alt="Members seated together in the Family Life Center"
      />

      <section className="bg-paper">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-8">
            <div>
              <p className="eyebrow text-red">Call</p>
              <Phone className="display mt-2 block text-5xl text-navy-deep hover:text-red" />
            </div>
            <div>
              <p className="eyebrow text-red">Services</p>
              <address className="mt-2 not-italic text-lg">
                <strong>{places.flc.name}</strong>
                <br />
                {places.flc.street}
                <br />
                {church.city}, {church.stateCode} {church.zip}
              </address>
            </div>
            <div>
              <p className="eyebrow text-red">The church on Howard Street</p>
              <p className="mt-2 text-lg">
                {places.annex.street}, {church.city}, {church.stateCode} {church.zip}
                <br />
                <span className="text-ink/65">Rented to {places.annex.tenant}</span>
              </p>
            </div>
            <div>
              <p className="eyebrow text-red">Follow along</p>
              <div className="mt-2 flex flex-wrap gap-4 text-lg">
                <a href={church.facebook} className="link" rel="noopener">
                  Facebook
                </a>
                <a href={church.youtube} className="link" rel="noopener">
                  YouTube
                </a>
                <a href={church.instagram} className="link" rel="noopener">
                  Instagram
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)] sm:p-10">
            <h2 className="display text-4xl text-navy-deep">Send a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section id="prayer" className="scroll-mt-24 bg-navy-deep">
        <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="text-white">
            <p className="eyebrow text-gold-bright">Prayer</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)]">Let us pray with you</h2>
            <blockquote className="scripture mt-6 text-2xl leading-snug text-white/90">
              “Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your
              requests be made known unto God.”
              <span className="mt-2 block font-display text-sm font-bold not-italic uppercase tracking-[0.2em] text-gold-bright">
                Philippians 4:6
              </span>
            </blockquote>
            <p className="mt-6 text-white/75">We gather to pray every Thursday night at 6:30.</p>
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-10">
            <PrayerForm />
          </div>
        </div>
      </section>
    </>
  );
}
