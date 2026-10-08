import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Star from "@/components/Star";
import { church, pastor, story, yearsOfService } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Eastern Star Missionary Baptist Church has served Louisville since 1911. Pastor Marcus S. Moses. 115th anniversary: I Press Toward the Mark.",
};

export default function StoryPage() {
  const years = yearsOfService();
  return (
    <>
      <PageHead
        eyebrow={`Since ${church.founded}`}
        title={
          <>
            {years} years <span className="text-gold-bright">at the Star</span>
          </>
        }
        intro="Eastern Star Baptist Church stands as a beacon of faith in Louisville: a place of prayer, peace and joy to all who join us."
        photo="/photos/church-golden.webp"
        alt="The brick Eastern Star Baptist Church on Howard Street"
        position="50% 55%"
      />

      <section className="bg-paper">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-red">Faithful living</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">Who we are</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              Our church was established in {church.founded} and has stood as a prominent part of the community since that
              time. It is our motto that “{church.motto.replace(/\.$/, "")}!”
            </p>
            <p>
              Our community is richly diverse, with people of different ages and backgrounds coming together to worship and
              serve together. We welcome all individuals seeking God’s love, and our doors are open to every soul seeking
              to welcome Jesus into their heart.
            </p>
            <p>
              In Paul’s letter to the Ephesians it was written that God’s plan was to bring all of creation together,
              everything in heaven and on earth, with Christ as the head. So if at any time we can be of service to you and
              your family, feel free to reach out to us.
            </p>
          </div>
        </div>
      </section>

      {/* The story, star by star */}
      <section className="bg-night text-white">
        <div className="wrap py-20 sm:py-28">
          <p className="eyebrow text-gold-bright">Our story</p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)]">Pressing toward the mark</h2>
          <ol className="relative mt-14 space-y-12 border-l-2 border-gold/40 pl-10 sm:pl-14">
            {story.map((s, n) => (
              <li key={s.title} className="relative" data-reveal={n % 2}>
                <Star className="absolute -left-[3.05rem] top-1 h-8 w-8 text-gold-bright sm:-left-[4.05rem]" />
                <p className="font-display text-xl font-bold uppercase tracking-[0.16em] text-gold-bright">{s.year}</p>
                <h3 className="display mt-2 text-4xl sm:text-5xl">{s.title}</h3>
                <p className="mt-3 max-w-2xl text-lg text-white/80">{s.body}</p>
              </li>
            ))}
          </ol>
          <blockquote className="scripture mt-16 max-w-3xl text-3xl leading-snug text-white/90 sm:text-4xl">
            “I press toward the mark for the prize of the high calling of God in Christ Jesus.”
            <span className="mt-3 block font-display text-base font-bold not-italic uppercase tracking-[0.2em] text-gold-bright">
              Philippians 3:14 · Our 115th anniversary theme
            </span>
          </blockquote>
        </div>
      </section>

      <section id="pastor" className="scroll-mt-24 bg-cream">
        <div className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(17,24,49,0.7)]">
            <Image src={pastor.photo} alt="Pastor Marcus S. Moses" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="eyebrow text-red">Our pastor</p>
            <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)] text-navy-deep">{pastor.name}</h2>
            <p className="mt-5 text-lg text-ink/80">
              Eastern Star is under the pastoral leadership of {pastor.name}, whose vision is for the church to continue to
              be of service, not only in our community but throughout the city of Louisville. Pastor Marcus leads Bible
              study every Wednesday night at 6.
            </p>
            <blockquote className="scripture mt-8 border-l-4 border-gold pl-6 text-2xl leading-snug text-navy-deep">
              “{pastor.quote}”
            </blockquote>
            <p className="mt-3 pl-7 font-display text-sm font-bold uppercase tracking-[0.2em] text-ink/60">
              Rev. Marcus S. Moses, Pastor
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="wrap py-20 sm:py-28">
          <p className="eyebrow text-red">Faith at work</p>
          <h2 className="display mt-3 max-w-4xl text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">
            Committed to spreading God’s message
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ink/80">
            Through the dedication of our pastoral leadership, faithful members and volunteers, we are committed to the
            teachings of Jesus Christ.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["/photos/outreach-table.webp", "Volunteers serving food at an outdoor outreach"],
              ["/photos/garden-2.webp", "Members tending the church garden"],
              ["/photos/outreach-servers.webp", "Three volunteers with trays of food"],
              ["/photos/outreach-coats.webp", "Church members gathered outdoors on a cold day"],
              ["/photos/christmas.webp", "A church member with Santa beside the Christmas tree"],
              ["/photos/van.webp", "The red Eastern Star Baptist Church van"],
              ["/photos/men-singing.webp", "Men of the church singing together"],
              ["/photos/kitchen-crew.webp", "The kitchen crew with plates ready to serve"],
            ].map(([src, alt], n) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-xl" data-reveal={n % 4}>
                <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="scroll-mt-24 bg-navy-deep text-white">
        <div className="wrap grid items-center gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-gold-bright">The Star newsletter</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)]">News from the Star</h2>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              Sunday School lessons, event dates, birthdays and Bible trivia, edited by Sis. Vanessa Hill. Ask for a copy on
              Sunday, or send us a note and we’ll get the latest issue to you.
            </p>
          </div>
          <Link href="/contact" className="btn btn-gold">
            Ask for the newsletter
          </Link>
        </div>
      </section>
    </>
  );
}
