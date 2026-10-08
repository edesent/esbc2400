import Link from "next/link";
import EasternStar from "@/components/EasternStar";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden text-white">
      <EasternStar className="absolute inset-0 -z-10 h-full w-full" />
      <div className="wrap py-32">
        <p className="eyebrow text-gold-bright">Page not found</p>
        <h1 className="display mt-4 text-[clamp(3.4rem,9vw,7.5rem)]">Follow the star home</h1>
        <p className="mt-5 max-w-xl text-lg text-white/80">That page isn’t here. Let’s get you back on the way.</p>
        <Link href="/" className="btn btn-gold mt-8">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
