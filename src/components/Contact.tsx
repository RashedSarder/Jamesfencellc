import { ExternalLink, Mail, MapPin, Phone, ThumbsUp } from "lucide-react";
import { business, fullAddress, links } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const cards = [
    {
      icon: Phone,
      title: "Call",
      items: [
        { label: business.phone.display, href: links.tel },
        ...(business.altPhone
          ? [{ label: `Also listed: ${business.altPhone.display}`, href: `tel:${business.altPhone.e164}` }]
          : []),
      ],
    },
    { icon: Mail, title: "Email", items: [{ label: business.email, href: links.email }] },
    { icon: MapPin, title: "Location", items: [{ label: fullAddress, href: links.directions, external: true }] },
    {
      icon: ThumbsUp,
      title: "Follow",
      items: [{ label: "Facebook page", href: business.facebookUrl, external: true }],
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Get in touch" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, items }) => (
            <li key={title} className="rounded-xl border border-stone-300 bg-white p-6">
              <Icon aria-hidden className="size-7 text-cedar-700" />
              <h3 className="mt-3 font-display text-2xl font-bold uppercase">{title}</h3>
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="link mt-2 block wrap-anywhere"
                  {...("external" in item ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                  {"external" in item && (
                    <>
                      <ExternalLink aria-hidden className="ml-1 inline size-3.5" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </>
                  )}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
