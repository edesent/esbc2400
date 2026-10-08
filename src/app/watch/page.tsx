import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import RadioDial from "@/components/RadioDial";
import YouTube from "@/components/YouTube";
import { church, featuredVideo, recentVideos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Watch & Listen",
  description:
    "Watch Eastern Star's Sunday morning worship live at 11 am on Facebook and YouTube, or listen Sundays at 8 am on The New Praize 104.7 FM and WLOU 1350 AM.",
};

export default function Watch() {
  return (
    <>
      <PageHead
        eyebrow="Watch & listen"
        title={
          <>
            Church, <span className="text-gold-bright">wherever you are</span>
          </>
        }
        intro="Morning worship streams live every Sunday at 11 on Facebook and YouTube, and the broadcast airs Sundays at 8 am on Louisville radio."
        photo="/photos/worship.webp"
        alt="Worship in the Family Life Center"
      />

      <section className="bg-paper">
        <div className="wrap py-20 sm:py-24">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow text-red">{featuredVideo.date}</p>
              <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)] text-navy-deep">{featuredVideo.title}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={church.youtube} className="btn btn-red" rel="noopener">
                YouTube channel
              </a>
              <a href={church.facebook} className="btn btn-line" rel="noopener">
                Facebook Live
              </a>
            </div>
          </div>
          <YouTube id={featuredVideo.id} title={`${featuredVideo.title} · ${featuredVideo.date}`} className="mt-10 shadow-2xl" />

          <h3 className="display mt-20 text-4xl text-navy-deep">Recent services</h3>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recentVideos.map((v) => (
              <div key={v.id}>
                <YouTube id={v.id} title={`${v.title} · ${v.date}`} />
                <p className="mt-3 font-display text-xl font-bold uppercase">{v.title}</p>
                <p className="text-ink/65">{v.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep text-white">
        <div className="wrap grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold-bright">On the radio</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,4.5rem)]">Sundays at 8 am</h2>
            <p className="mt-4 max-w-lg text-lg text-white/80">
              Tune in on The New Praize 104.7 FM or WLOU 1350 AM, or press “Listen live” to stream from anywhere.
            </p>
          </div>
          <RadioDial />
        </div>
      </section>
    </>
  );
}
