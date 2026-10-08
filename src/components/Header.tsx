"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

/** Clear over the photo at the top of each page, solid once you scroll. */
export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const filled = solid || open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        filled ? "bg-paper/95 text-navy-deep shadow-[0_10px_30px_-20px_rgba(0,0,0,0.5)] backdrop-blur" : "text-white"
      }`}
    >
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6 sm:h-[5.5rem]">
        <Link href="/" className="flex items-center gap-3" aria-label="Eastern Star Missionary Baptist Church, home">
          <Image
            src={filled ? "/mark.png" : "/mark-light.png"}
            alt=""
            width={640}
            height={394}
            priority
            className="h-11 w-auto sm:h-14"
          />
          <span className="leading-none">
            <span className="display block text-[1.55rem] tracking-[0.01em] sm:text-[1.9rem]">Eastern Star</span>
            <span
              className={`mt-0.5 block font-display text-[0.68rem] font-bold uppercase tracking-[0.2em] sm:text-[0.78rem] ${
                filled ? "text-red" : "text-gold-bright"
              }`}
            >
              Missionary Baptist<span className="hidden sm:inline"> · Louisville</span>
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-md px-3.5 py-2 font-display text-[1.02rem] font-bold uppercase tracking-[0.1em] transition ${
                path === n.href ? (filled ? "bg-navy/10" : "bg-white/15") : filled ? "hover:bg-navy/5" : "hover:bg-white/10"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/visit#plan" className="btn btn-red ml-3 !px-5 !py-3 !text-[0.95rem]">
            Plan a visit
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden>
            <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="wrap pb-6 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-1 border-t border-navy/10 pt-3">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="display block rounded-lg px-2 py-3 text-3xl hover:bg-navy/5">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/visit#plan" className="btn btn-red mt-4 w-full">
            Plan a visit
          </Link>
        </nav>
      )}
    </header>
  );
}
