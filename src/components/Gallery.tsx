import { ExternalLink } from "lucide-react";
import { projectPhotos } from "@/content/gallery";
import { business } from "@/lib/site";
import { ClickToLoad } from "./ClickToLoad";
import { GalleryGrid } from "./GalleryGrid";
import { SectionHeading } from "./SectionHeading";

const pagePlugin = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
  business.facebookUrl,
)}&tabs=timeline&width={width}&height=600&small_header=true&adapt_container_width=true&hide_cover=false`;

export function Gallery() {
  const hasPhotos = projectPhotos.length > 0;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section">
      <div className="container-x">
        {hasPhotos ? (
          <>
            <SectionHeading id="gallery-title" eyebrow="Our work" title="Project gallery">
              Fences and gates we have built. Select a photo to enlarge it.
            </SectionHeading>
            <GalleryGrid photos={projectPhotos} />
            <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
              More on Facebook <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading id="gallery-title" eyebrow="Our work" title="See our recent projects">
                Our job photos and updates are posted on our Facebook page. Have a look for ideas, then tell us which
                style you like.
              </SectionHeading>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  View our Facebook page <ExternalLink aria-hidden className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a href="#estimate" className="btn btn-outline">
                  Request an estimate
                </a>
              </div>
            </div>
            <ClickToLoad
              title="James Construction and Fencing posts on Facebook"
              src={pagePlugin}
              buttonLabel="Show Facebook posts here"
              note="Loads content from Facebook, which may set cookies."
              height={600}
              auto
              maxWidth={500}
            />
          </div>
        )}
      </div>
    </section>
  );
}
