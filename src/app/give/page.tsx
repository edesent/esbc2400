import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Star from "@/components/Star";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description: "Support Eastern Star Missionary Baptist Church through tithes, offerings and gifts with Cash App.",
};

export default function Give() {
  return (
    <>
      <PageHead
        eyebrow="Giving"
        title={
          <>
            More blessed <span className="text-gold-bright">to give</span>
          </>
        }
        intro="“It is more blessed to give than to receive” (Acts 20:35). At Eastern Star, we encourage a culture of giving and service."
        photo="/photos/outreach-line.webp"
        alt="Volunteers serving food to families at a church outreach"
      />

      <section className="bg-paper">
        <div className="wrap grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              Every gift makes an incredible difference to our church, to the people of this community, and to the
              ministries we provide. You may give to our ministries, your tithes and offerings, or simply a gift to the
              church.
            </p>
            <p>
              We are so grateful for the commitment and generosity of our members and donors, and for the service those
              gifts make possible.
            </p>
            <blockquote className="scripture border-l-4 border-gold pl-6 text-2xl leading-snug text-navy-deep">
              “He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.”
              <span className="mt-2 block font-display text-sm font-bold not-italic uppercase tracking-[0.2em] text-ink/60">
                Proverbs 22:9
              </span>
            </blockquote>
          </div>

          <div className="rounded-3xl bg-navy-deep p-8 text-center text-white shadow-[0_40px_80px_-40px_rgba(17,24,49,0.9)] sm:p-12">
            <Star className="mx-auto h-10 w-10 text-gold-bright" />
            <p className="eyebrow mt-5 text-gold-bright">Give with Cash App</p>
            <p className="display mt-3 break-all text-[clamp(2.6rem,6vw,4rem)]">{church.cashTag}</p>
            <a href={church.cashApp} className="btn btn-red mt-8 w-full" rel="noopener">
              Give now
            </a>
            <p className="mt-6 text-white/70">You can also give in person during Sunday worship.</p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-20 sm:py-24">
          <blockquote className="scripture mx-auto max-w-4xl text-center text-[clamp(1.6rem,3.4vw,2.6rem)] leading-snug text-navy-deep">
            “Remember that the person who plants few seeds will have a small crop; the one who plants many seeds will
            have a large crop. You should each give, then, as you have decided, not with regret or out of a sense of duty;
            for God loves the one who gives gladly.”
          </blockquote>
          <p className="mt-6 text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-ink/60">
            2 Corinthians 9:6–7 (GNT)
          </p>
        </div>
      </section>
    </>
  );
}
