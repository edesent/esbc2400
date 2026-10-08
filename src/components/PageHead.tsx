import Image from "next/image";

/** A photographic masthead for every inside page. */
export default function PageHead({
  eyebrow,
  title,
  intro,
  photo,
  alt,
  position = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  photo: string;
  alt: string;
  position?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[64vh] items-end overflow-hidden bg-night text-white">
      <Image src={photo} alt={alt} fill priority sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/30" />
      <div className="wrap pb-14 pt-36 sm:pb-20">
        <p className="eyebrow rise text-gold-bright">{eyebrow}</p>
        <h1 className="display rise on-photo mt-4 max-w-5xl text-[clamp(3.2rem,9vw,7.5rem)]" style={{ animationDelay: "0.1s" }}>
          {title}
        </h1>
        {intro && (
          <p className="rise on-photo mt-6 max-w-2xl text-lg text-white/90 sm:text-xl" style={{ animationDelay: "0.2s" }}>
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
