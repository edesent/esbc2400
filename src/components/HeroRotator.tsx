"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Slide = { src: string; alt: string; position?: string };

/** Full-bleed photos that cross-fade and drift slowly behind the hero type. */
export default function HeroRotator({ slides, every = 6500 }: { slides: Slide[]; every?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), every);
    return () => clearInterval(t);
  }, [slides.length, every]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-night" aria-hidden>
      {slides.map((s, n) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${n === i ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={n === 0}
            sizes="100vw"
            className={`object-cover ${n === i ? "drift" : ""}`}
            style={{ objectPosition: s.position ?? "center" }}
          />
        </div>
      ))}
    </div>
  );
}
