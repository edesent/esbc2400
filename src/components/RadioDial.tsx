"use client";

import { useEffect, useState } from "react";
import { radio } from "@/lib/site";

const bands = {
  FM: { min: 88, max: 108, ticks: [88, 92, 96, 100, 104, 108] },
  AM: { min: 530, max: 1700, ticks: [530, 700, 900, 1100, 1300, 1500, 1700] },
} as const;

/**
 * An old radio dial tuned to the church's Sunday broadcast. It swings between
 * the two stations on its own until someone picks one.
 */
export default function RadioDial() {
  const [which, setWhich] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setWhich((w) => (w + 1) % radio.stations.length), 4200);
    return () => clearInterval(t);
  }, [auto]);

  const st = radio.stations[which];
  const band = bands[st.band as "FM" | "AM"];
  const pct = ((Number(st.freq) - band.min) / (band.max - band.min)) * 100;

  return (
    <div className="rounded-[1.75rem] bg-gradient-to-b from-[#3a2a1c] to-[#22170e] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:p-4">
      <div className="rounded-[1.25rem] bg-gradient-to-b from-[#f6e7c3] to-[#e7cf98] p-5 text-[#3a2a1c] sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-sm font-bold uppercase tracking-[0.25em]">{radio.time}</p>
          <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.2em]">
            <span className="h-2.5 w-2.5 rounded-full bg-red shadow-[0_0_10px_2px_rgba(217,35,29,0.7)]" />
            On air
          </p>
        </div>

        <p className="mt-4 font-display text-[clamp(4.5rem,13vw,8rem)] font-extrabold leading-none tracking-tight" aria-live="polite">
          {st.freq}
          <span className="ml-2 text-[0.35em] tracking-[0.1em]">{st.band}</span>
        </p>
        <p className="mt-1 text-lg font-semibold">{st.name}</p>

        {/* the dial */}
        <div className="relative mt-6 h-16 rounded-lg bg-[#2a1d12] px-4 shadow-inner">
          <div className="absolute inset-x-4 top-3 flex justify-between">
            {band.ticks.map((t) => (
              <span key={t} className="font-display text-[0.7rem] font-bold text-[#f6e7c3]/70">
                {t}
              </span>
            ))}
          </div>
          <div className="absolute inset-x-4 bottom-3 h-3 bg-[repeating-linear-gradient(90deg,rgba(246,231,195,0.55)_0_1px,transparent_1px_8px)]" />
          <div className="absolute inset-x-4 top-0 bottom-0">
            <span
              className="needle absolute top-1.5 bottom-1.5 w-[3px] -translate-x-1/2 rounded bg-red shadow-[0_0_12px_rgba(217,35,29,0.9)]"
              style={{ left: `${pct}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {radio.stations.map((s, n) => (
            <button
              key={s.freq}
              type="button"
              onClick={() => {
                setAuto(false);
                setWhich(n);
              }}
              aria-pressed={which === n}
              className={`rounded-full px-5 py-2.5 font-display text-base font-bold uppercase tracking-[0.12em] transition ${
                which === n ? "bg-[#3a2a1c] text-[#f6e7c3]" : "ring-2 ring-inset ring-[#3a2a1c]/40 hover:ring-[#3a2a1c]"
              }`}
            >
              {s.freq} {s.band}
            </button>
          ))}
          <a href={radio.listenUrl} className="btn btn-red ml-auto !py-3" rel="noopener">
            Listen live
          </a>
        </div>
      </div>
    </div>
  );
}
