import Image from "next/image";
import Link from "next/link";
import { church, feeding, nav, places, radio, weekly, yearsOfService } from "@/lib/site";
import Phone from "./Phone";
import Star from "./Star";

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image src="/mark-light.png" alt="" width={640} height={394} className="h-16 w-auto" />
          <p className="display mt-5 text-4xl">Eastern Star</p>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold-bright">
            Missionary Baptist Church
          </p>
          <p className="scripture mt-5 max-w-xs text-xl text-white/80">“{church.motto}”</p>
        </div>

        <div>
          <p className="eyebrow text-gold-bright">Every week</p>
          <ul className="mt-4 space-y-2.5 text-white/85">
            {weekly.map((w) => (
              <li key={w.name}>
                <span className="font-semibold text-white">{w.name}</span>
                <br />
                {w.day}s · {w.time}
              </li>
            ))}
            <li>
              <span className="font-semibold text-white">{feeding.name}</span>
              <br />
              {feeding.short}
            </li>
            <li>
              <span className="font-semibold text-white">On the radio</span>
              <br />
              {`${radio.time} · 104.7 FM & 1350 AM`}
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-bright">Find us</p>
          <address className="mt-4 not-italic text-white/85">
            <span className="font-semibold text-white">{places.flc.name}</span>
            <br />
            {places.flc.street}
            <br />
            {church.city}, {church.stateCode} {church.zip}
          </address>
          <p className="mt-3 text-sm text-white/60">
            Our brick church at {places.annex.street} is rented to {places.annex.tenant}.
          </p>
          <p className="mt-4">
            <Phone className="font-display text-2xl font-bold tracking-wide text-gold-bright hover:underline" />
          </p>
          <Link href="/contact" className="link mt-2 inline-block text-white/85">
            Send us a message
          </Link>
        </div>

        <div>
          <p className="eyebrow text-gold-bright">Explore</p>
          <ul className="mt-4 space-y-2">
            {[...nav, { href: "/contact", label: "Contact & Prayer" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/85 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 text-sm">
            <a href={church.facebook} className="link text-white/85" rel="noopener">
              Facebook
            </a>
            <a href={church.youtube} className="link text-white/85" rel="noopener">
              YouTube
            </a>
            <a href={church.instagram} className="link text-white/85" rel="noopener">
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Star className="h-3.5 w-3.5 text-gold-bright" />
            {yearsOfService()} years in Louisville · Since {church.founded}
          </p>
          <p>
            © {new Date().getFullYear()} {church.name} ·{" "}
            <a
              href="https://elijahdesent.com/churches"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white hover:underline"
            >
              Church website development by Elijah Desent
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
