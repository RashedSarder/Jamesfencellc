import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import heroImage from "@/assets/hero-fence.jpg";
import { business, links } from "@/lib/site";

const points = ["Free estimates", "New fences and repairs", "Based in Jackson, Missouri"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-pine-900 text-white">
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-900/95 via-pine-900/75 to-pine-900/20" />
      <div className="container-x py-20 sm:py-28 lg:py-36">
        <p className="eyebrow text-cedar-300">Fence contractor · Jackson, MO</p>
        <h1
          id="hero-title"
          className="mt-4 max-w-3xl font-display text-5xl leading-[0.98] font-bold uppercase sm:text-6xl lg:text-7xl"
        >
          Fencing built for your property in Jackson, Missouri
        </h1>
        <p className="mt-6 max-w-xl text-lg text-stone-100 sm:text-xl">
          {business.name} installs and repairs fences and gates across {business.serviceArea}. Tell us what you want to
          fence in, and we will talk it through with you.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#estimate" className="btn btn-primary">
            Request a free estimate <ArrowRight aria-hidden className="size-5" />
          </a>
          <a href={links.tel} className="btn btn-ghost">
            <Phone aria-hidden className="size-5" /> Call {business.phone.display}
          </a>
        </div>
        <ul className="mt-10 flex flex-col gap-3 font-semibold sm:flex-row sm:flex-wrap sm:gap-x-8">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check aria-hidden className="size-5 text-cedar-300" /> {point}
            </li>
          ))}
        </ul>
      </div>
      <p className="absolute right-3 bottom-2 text-xs text-white/70">Illustrative photo</p>
    </section>
  );
}
