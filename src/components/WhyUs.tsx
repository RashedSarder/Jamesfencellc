import Image from "next/image";
import { ClipboardList, Fence, MapPin, MessageSquare } from "lucide-react";
import picketImage from "@/assets/picket-detail.jpg";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  {
    icon: ClipboardList,
    title: "Free estimates",
    text: "Ask about your project and get an estimate before you decide anything.",
  },
  {
    icon: Fence,
    title: "Several fence styles",
    text: "Wood privacy, cedar, vinyl, chain link and two-rail from one local contractor, so you can compare.",
  },
  {
    icon: MapPin,
    title: "Local to Jackson",
    text: "Based on Highway 177 and serving neighbors in southeast Missouri and southern Illinois.",
  },
  {
    icon: MessageSquare,
    title: "Easy to reach",
    text: "Call, email or send the form, whichever is easiest for you.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section bg-stone-200/60">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHeading id="why-title" eyebrow="Why choose us" title="Straightforward help with your fence" />
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden className="size-8 text-cedar-700" />
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-1.5 text-stone-700">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <figure className="mx-auto w-full max-w-sm">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl">
            <Image
              src={picketImage}
              alt="Close view of a rounded-top wooden picket fence"
              fill
              placeholder="blur"
              sizes="(min-width: 640px) 384px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-sm text-stone-600">Illustrative photo</figcaption>
        </figure>
      </div>
    </section>
  );
}
