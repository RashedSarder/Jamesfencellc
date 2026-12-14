import { Mail, Phone } from "lucide-react";
import { mailerConfig } from "@/lib/mailer";
import { business, links } from "@/lib/site";
import { EstimateForm } from "./EstimateForm";

const helpful = [
  "Where the fence will go",
  "The style you like, if you know it",
  "A rough length and how many gates",
  "Anything damaged that needs repair",
];

export function EstimateSection() {
  return (
    <section id="estimate" aria-labelledby="estimate-title" className="section bg-cedar-700">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.25fr]">
        <div className="text-white">
          <p className="eyebrow">Free estimate</p>
          <h2 id="estimate-title" className="mt-3 font-display text-4xl leading-none font-bold uppercase sm:text-5xl">
            Tell us about your fence
          </h2>
          <p className="mt-4 text-lg">A few details help us understand the job. It is helpful to include:</p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5">
            {helpful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 font-semibold">Rather talk now?</p>
          <a href={links.tel} className="mt-2 flex items-center gap-3 font-display text-3xl font-bold">
            <Phone aria-hidden className="size-6" /> {business.phone.display}
          </a>
          <a href={links.email} className="mt-3 flex items-center gap-3 font-semibold break-all underline underline-offset-4">
            <Mail aria-hidden className="size-5 shrink-0" /> {business.email}
          </a>
        </div>
        <div className="rounded-2xl bg-stone-50 p-5 shadow-xl sm:p-8">
          <EstimateForm directSend={mailerConfig() !== null} />
        </div>
      </div>
    </section>
  );
}
