"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Phone } from "lucide-react";
import { business, links } from "@/lib/site";

/** Fixed call / estimate bar on small screens; steps aside while the form is in view. */
export function MobileCtaBar() {
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const form = document.getElementById("estimate");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), {
      rootMargin: "0px 0px -30% 0px",
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick contact"
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-white/15 bg-pine-900 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden ${
        formInView ? "invisible" : ""
      }`}
    >
      <a href={links.tel} className="btn btn-ghost" aria-label={`Call ${business.phone.display}`}>
        <Phone aria-hidden className="size-5" /> Call
      </a>
      <a href="#estimate" className="btn btn-primary">
        <ClipboardList aria-hidden className="size-5" /> Free estimate
      </a>
    </nav>
  );
}
