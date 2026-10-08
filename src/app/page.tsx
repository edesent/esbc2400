import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import EasternStar, { RisingStar } from "@/components/EasternStar";
import HeroRotator from "@/components/HeroRotator";
import RadioDial from "@/components/RadioDial";
import Star from "@/components/Star";
import YouTube from "@/components/YouTube";
import {
  church,
  currentNotices,
  featuredVideo,
  ministries,
  pastor,
  places,
  rental,
  weekly,
  yearsOfService,
} from "@/lib/site";

export const revalidate = 3600;

const slides = [
  { src: "/photos/church-golden.webp", alt: "Eastern Star Baptist Church, the brick church on Howard Street, at golden hour", position: "50% 60%" },
  { src: "/photos/congregation.webp", alt: "The church family gathered together in the Family Life Center", position: "50% 40%" },
  { src: "/photos/pastor-moses.webp", alt: "Pastor Marcus S. Moses preaching", position: "50% 25%" },
  { src: "/photos/flc-sign.webp", alt: "The Dr. Alex J. Moses Sr. Family Life Center with its gold stars", position: "50% 35%" },
];

export default function Home() {
  const years = yearsOfService();
  const notices = currentNotices();

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden text-white">
        <HeroRotator slides={slides} />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/45 to-night/35" />
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-night/70 to-transparent lg:w-2/3" />

        <div className="wrap relative pb-10 pt-40 sm:pb-14">
          <p className="eyebrow rise flex items-center gap-3 text-gold-bright">
            <Star className="h-4 w-4" />
            Louisville, Kentucky · Since {church.founded}
          </p>
          <h1
            className="display rise on-photo mt-5 max-w-6xl text-[clamp(3.6rem,10.5vw,9.5rem)]"
            style={{ animationDelay: "0.1s" }}
          >
            We want to see <span className="text-gold-bright">you</span> at the Star!
          </h1>
          <p className="rise on-photo mt-6 max-w-2xl text-lg text-white/90 sm:text-xl" style={{ animationDelay: "0.2s" }}>
            {church.name}. Sunday worship at 11 am in our fellowship hall, {places.flc.street}. Come as you are.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
            <Link href="/visit#plan" className="btn btn-red">
              Plan a visit
            </Link>
            <Link href="/watch" className="btn btn-ghost">
              Watch Sunday’s service
            </Link>
          </div>

          <dl className="rise mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/15 backdrop-blur-sm sm:grid-cols-4" style={{ animationDelay: "0.45s" }}>
            {weekly.map((w) => (
              <div key={w.name} className="bg-night/55 px-4 py-4 sm:px-5">
                <dt className="font-display text-sm font-bold uppercase tracking-[0.16em] text-gold-bright">{w.name}</dt>
                <dd className="mt-1 font-display text-2xl font-bold uppercase sm:text-[1.7rem]">
                  {w.day.slice(0, 3)} · {w.time}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {notices.length > 0 && (
        <section className="bg-gold-bright text-night">
          <div className="wrap flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6">
            {notices.map((n) => (
              <p key={n.title}>
                <strong className="font-display text-lg uppercase tracking-wide">{n.title}</strong> · {n.when} · {n.summary}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* ───────── The eastern star ───────── */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <div className="absolute inset-0 -z-10" data-reveal>
          <EasternStar className="h-full w-full" withStar={false} />
        </div>
        <div className="wrap grid min-h-[86vh] items-center gap-12 py-24 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="eyebrow text-gold-bright" data-reveal>
              Matthew 2:2
            </p>
            <blockquote className="scripture mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.12] text-white" data-reveal="1">
              “For we have seen his star in the east, and are come to worship him.”
            </blockquote>
            <p className="mt-8 max-w-xl text-lg text-white/80 sm:text-xl" data-reveal="2">
              The wise men followed a star until it brought them to Jesus. For more than a century, the Eastern Star has
              been pointing West Louisville to the same place.
            </p>
          </div>
          <div className="lg:justify-self-end" data-reveal="3">
            <RisingStar className="-mb-6 h-40 w-40 sm:h-52 sm:w-52 lg:-ml-6" />
            <p className="display text-[clamp(8rem,24vw,17rem)] leading-[0.8] text-gold-bright">
              <CountUp to={years} />
            </p>
            <p className="display mt-2 text-4xl sm:text-5xl">Years of faith</p>
            <p className="mt-3 font-display text-lg font-bold uppercase tracking-[0.2em] text-white/70">
              {church.founded} – today
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Welcome ───────── */}
      <section className="bg-paper">
        <div className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative" data-reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(17,24,49,0.7)]">
              <Image
                src={pastor.photo}
                alt="Pastor Marcus S. Moses preaching from the pulpit"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 rounded-xl bg-red px-6 py-4 text-white shadow-xl sm:-right-6">
              <p className="display text-3xl">{pastor.name}</p>
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/80">Pastor</p>
            </div>
          </div>
          <div>
            <p className="eyebrow text-red" data-reveal>
              Welcome to Eastern Star
            </p>
            <h2 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)] text-navy-deep" data-reveal="1">
              A place of prayer, peace & joy
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80" data-reveal="2">
              <p>
                Our church was established in {church.founded} and has stood as a prominent part of this community ever
                since. We are under the pastoral leadership of {pastor.name}, whose vision is for the church to keep
                serving, not only in our neighborhood but throughout the city of Louisville.
              </p>
              <p>
                Our community is richly diverse, with people of all ages and backgrounds coming together to worship and
                serve. If at any time we can be of service to you and your family, reach out to us.
              </p>
            </div>
            <figure className="mt-8 border-l-4 border-gold pl-6" data-reveal="3">
              <blockquote className="scripture text-2xl leading-snug text-navy-deep">
                “Spread our wings and soar as God would want us to, wanting the best, because eagles don’t hang
                with chickens!”
              </blockquote>
              <figcaption className="mt-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-ink/60">
                Pastor Marcus S. Moses
              </figcaption>
            </figure>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal="4">
              <Link href="/story" className="btn btn-navy">
                Our story
              </Link>
              <Link href="/visit" className="btn btn-line">
                What to expect
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Look for the stars ───────── */}
      <section className="grid bg-green text-white lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-[40rem]">
          <Image
            src="/photos/flc-sign.webp"
            alt="The green Dr. Alex J. Moses Sr. Family Life Center, with three gold stars on the front"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center">
          <div className="px-6 py-16 sm:px-12 lg:px-16" data-reveal>
            <p className="eyebrow flex items-center gap-2 text-gold-bright">
              <Star className="h-4 w-4" />
              <Star className="h-4 w-4" />
              <Star className="h-4 w-4" />
            </p>
            <h2 className="display mt-5 text-[clamp(3rem,7vw,6rem)]">
              Look for the <span className="text-gold-bright">gold stars</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg text-white/90">
              We worship in our fellowship hall, the {places.flc.name}: the green building with the gold stars at{" "}
              <strong>{places.flc.street}</strong>. The brick church at {places.annex.street} is rented to{" "}
              {places.annex.tenant}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={places.flc.mapsUrl} className="btn btn-gold" rel="noopener">
                Get directions
              </a>
              <Link href="/visit" className="btn btn-ghost">
                Plan your first Sunday
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Every week ───────── */}
      <section className="bg-cream">
        <div className="wrap py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-red" data-reveal>
                Join us weekly
              </p>
              <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)] text-navy-deep" data-reveal="1">
                Every week at the Star
              </h2>
            </div>
            <Link href="/visit#week" className="btn btn-line" data-reveal="2">
              Plan a visit
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {weekly.map((w, n) => (
              <div key={w.name} className="rounded-2xl bg-white p-7 shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)]" data-reveal={n}>
                <p className="font-display text-base font-bold uppercase tracking-[0.18em] text-red">{w.day}</p>
                <p className="display mt-3 text-6xl text-navy-deep">{w.time.replace(" ", " ")}</p>
                <p className="mt-4 font-display text-2xl font-bold uppercase">{w.name}</p>
                <p className="mt-1 text-ink/70">{w.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Motto plate ───────── */}
      <section className="relative isolate overflow-hidden text-white">
        <Image
          src="/photos/congregation.webp"
          alt="The church family gathered together, many dressed in pink"
          fill
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: "50% 45%" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/70 to-navy-deep/40" />
        <div className="wrap py-28 sm:py-40">
          <p className="eyebrow text-gold-bright" data-reveal>
            Our motto
          </p>
          <p className="display on-photo mt-5 max-w-5xl text-[clamp(3rem,8vw,7rem)]" data-reveal="1">
            If we strive together, we will <span className="text-gold-bright">arrive</span> together.
          </p>
        </div>
      </section>

      {/* ───────── Ministries ───────── */}
      <section className="bg-paper">
        <div className="wrap py-20 sm:py-28">
          <p className="eyebrow text-red" data-reveal>
            Serving God & neighbor
          </p>
          <h2 className="display mt-3 max-w-4xl text-[clamp(2.8rem,6vw,5rem)] text-navy-deep" data-reveal="1">
            Of service to our community & all of Louisville
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m, n) => (
              <article key={m.name} className="group overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-35px_rgba(17,24,49,0.6)]" data-reveal={n % 3}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={m.photo}
                    alt={m.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-red">{m.when}</p>
                  <h3 className="display mt-2 text-3xl text-navy-deep">{m.name}</h3>
                  <p className="mt-2 text-ink/75">{m.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Radio + watch ───────── */}
      <section className="bg-navy-deep text-white">
        <div className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-gold-bright" data-reveal>
              Sunday mornings
            </p>
            <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)]" data-reveal="1">
              Listen every Sunday at 8 am
            </h2>
            <p className="mt-4 max-w-lg text-lg text-white/80" data-reveal="2">
              Eastern Star is on the radio every Sunday morning. Tune in on your way to church, or stream it from anywhere.
            </p>
            <div className="mt-8" data-reveal="3">
              <RadioDial />
            </div>
          </div>
          <div>
            <p className="eyebrow text-gold-bright" data-reveal>
              Livestreamed at 11 am
            </p>
            <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)]" data-reveal="1">
              Can’t make it? Watch.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-white/80" data-reveal="2">
              Morning worship streams live on Facebook and YouTube every Sunday. Here is our{" "}
              {featuredVideo.title.toLowerCase()} service from {featuredVideo.date.replace(/^Sunday, /, "")}.
            </p>
            <div className="mt-8" data-reveal="3">
              <YouTube id={featuredVideo.id} title={`${featuredVideo.title} · ${featuredVideo.date}`} className="shadow-2xl" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3" data-reveal="4">
              <Link href="/watch" className="btn btn-gold">
                More services
              </Link>
              <a href={church.facebook} className="btn btn-ghost" rel="noopener">
                Facebook Live
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Family Life Center ───────── */}
      <section className="bg-cream">
        <div className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid grid-cols-2 gap-3" data-reveal>
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src="/photos/hall-wide.webp" alt="The Family Life Center hall set with rows of chairs" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/photos/hall-kitchen.webp" alt="The Family Life Center kitchen" fill sizes="(min-width: 1024px) 27vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/photos/hall-floor.webp" alt="The open hall floor of the Family Life Center" fill sizes="(min-width: 1024px) 27vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="eyebrow text-red" data-reveal>
              Reserve our Family Life Center today
            </p>
            <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)] text-navy-deep" data-reveal="1">
              Room for your whole family
            </h2>
            <p className="mt-5 text-lg text-ink/80" data-reveal="2">
              Weddings and receptions, funerals and repasts, banquets, conferences and meetings. Tables, chairs, Wi-Fi and
              cleaning come standard.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6" data-reveal="3">
              <div>
                <dt className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink/60">Guests</dt>
                <dd className="display text-6xl text-navy-deep">{rental.capacity}</dd>
              </div>
              <div>
                <dt className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink/60">Square feet</dt>
                <dd className="display text-6xl text-navy-deep">{rental.squareFeet}</dd>
              </div>
            </dl>
            <Link href="/family-life-center" className="btn btn-red mt-10" data-reveal="4">
              Prices & booking
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Closing ───────── */}
      <section className="relative isolate overflow-hidden text-white">
        <Image
          src="/photos/flc-sign.webp"
          alt="The Dr. Alex J. Moses Sr. Family Life Center, our fellowship hall, with its gold stars"
          fill
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: "50% 30%" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/20" />
        <div className="wrap flex min-h-[80vh] flex-col justify-end py-20 sm:py-28">
          <p className="eyebrow text-gold-bright" data-reveal>
            This Sunday
          </p>
          <h2 className="display on-photo mt-4 max-w-4xl text-[clamp(3.4rem,9vw,8rem)]" data-reveal="1">
            Come home to the Star
          </h2>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal="2">
            <Link href="/visit#plan" className="btn btn-red">
              Plan a visit
            </Link>
            <Link href="/give" className="btn btn-ghost">
              Give
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
