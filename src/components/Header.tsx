"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, links, navItems } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-pine-900 text-white">
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <a href="#top" className="rounded-md" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-6 font-semibold">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="py-2 whitespace-nowrap hover:text-cedar-300">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href={links.tel} className="hidden items-center gap-2 font-semibold whitespace-nowrap hover:text-cedar-300 md:flex">
            <Phone aria-hidden className="size-4" />
            {business.phone.display}
          </a>
          <a href="#estimate" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Request an estimate
          </a>
          <a
            href={links.tel}
            className="grid size-11 place-items-center rounded-md border border-white/30 md:hidden"
            aria-label={`Call ${business.phone.display}`}
          >
            <Phone aria-hidden className="size-5" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-md border border-white/30 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-white/10 xl:hidden">
        <ul className="container-x max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-2 text-lg font-semibold">
          {navItems.map((item) => (
            <li key={item.href} className="border-b border-white/10">
              <a href={item.href} className="block py-3.5" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a href="#estimate" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
              Request an estimate
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
