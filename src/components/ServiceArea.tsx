import { MapPin, Navigation } from "lucide-react";
import { business, fullAddress, links } from "@/lib/site";
import { ClickToLoad } from "./ClickToLoad";
import { SectionHeading } from "./SectionHeading";

export function ServiceArea() {
  return (
    <section id="service-area" aria-labelledby="area-title" className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading id="area-title" eyebrow="Service area" title="Jackson, Missouri and the surrounding region">
            We are based in Jackson and serve {business.serviceArea}. Not sure whether your property is in range? Send us
            the location and ask.
          </SectionHeading>
          <p className="mt-6 flex gap-3 font-semibold">
            <MapPin aria-hidden className="size-6 shrink-0 text-cedar-700" />
            {fullAddress}
          </p>
          <a href={links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6">
            <Navigation aria-hidden className="size-5" /> Get directions
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <ClickToLoad
          title={`Map showing ${fullAddress}`}
          src={links.mapEmbed}
          buttonLabel="Show map"
          note="Loads Google Maps, which may set cookies."
          height={360}
        />
      </div>
    </section>
  );
}
