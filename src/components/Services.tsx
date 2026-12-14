import { ArrowRight, CloudLightning, Wrench } from "lucide-react";
import { fenceTypes } from "@/content/services";
import { FenceArt } from "./FenceArt";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHeading id="services-title" eyebrow="What we do" title="Fences and gates">
          Fencing is our main work. Not sure which style suits your yard or land? Describe what you need the fence to do
          and ask us.
        </SectionHeading>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fenceTypes.map((service) => (
            <li key={service.title} className="rounded-xl border border-stone-300 bg-white p-6">
              <FenceArt kind={service.art} className="h-20 w-full max-w-44 text-pine-700" />
              <h3 className="mt-5 font-display text-2xl font-bold uppercase">{service.title}</h3>
              <p className="mt-2 text-stone-700">{service.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-6 rounded-xl bg-pine-900 p-6 text-white sm:p-8 md:grid-cols-[1fr_1fr_auto] md:items-center">
          <div className="flex gap-4">
            <Wrench aria-hidden className="size-8 shrink-0 text-cedar-300" />
            <div>
              <h3 className="font-display text-2xl font-bold uppercase">Fence repair</h3>
              <p className="text-stone-200">Leaning posts, broken boards or a section that has come down.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <CloudLightning aria-hidden className="size-8 shrink-0 text-cedar-300" />
            <div>
              <h3 className="font-display text-2xl font-bold uppercase">Storm damage</h3>
              <p className="text-stone-200">Repairs after wind or falling limbs have damaged your fence.</p>
            </div>
          </div>
          <a href="#estimate" className="btn btn-primary">
            Ask about a repair <ArrowRight aria-hidden className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
