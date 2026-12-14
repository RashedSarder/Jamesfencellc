import { ExternalLink, Star } from "lucide-react";
import { reviews } from "@/content/reviews";
import { business, links } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

function ReviewLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
      <Star aria-hidden className="size-5 text-cedar-300" />
      {children}
      <ExternalLink aria-hidden className="size-4" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section bg-pine-900 text-white">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="Hear it from customers" dark>
          Read what people have posted about us where they posted it. If we have built or repaired a fence for you, we
          would appreciate your review.
        </SectionHeading>

        {reviews.length > 0 && (
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <li key={`${review.author}-${review.url}`}>
                <figure className="h-full rounded-xl bg-white p-6 text-ink">
                  <blockquote>“{review.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold">
                    {review.author} ·{" "}
                    <a href={review.url} target="_blank" rel="noopener noreferrer" className="link">
                      {review.source}
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ReviewLink href={business.facebookReviewsUrl}>Reviews on Facebook</ReviewLink>
          <ReviewLink href={links.googleListing}>Find us on Google</ReviewLink>
        </div>
      </div>
    </section>
  );
}
