import { business, fullAddress, links, navItems } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-pine-900 pt-14 pb-28 text-stone-200 md:pb-10">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div className="text-white">
          <Logo />
          <p className="mt-4 max-w-xs text-stone-300">
            Fences and gates in Jackson, Missouri, serving {business.serviceArea}.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#estimate" className="inline-block py-1 hover:underline">
                Free estimate
              </a>
            </li>
          </ul>
        </nav>
        <address className="space-y-2 not-italic">
          <p>
            <a href={links.tel} className="font-semibold text-white hover:underline">
              {business.phone.display}
            </a>
          </p>
          <p>
            <a href={links.email} className="wrap-anywhere hover:underline">
              {business.email}
            </a>
          </p>
          <p>
            <a href={links.directions} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {fullAddress}
            </a>
          </p>
          <p>
            <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Facebook
            </a>
          </p>
        </address>
      </div>
      <p className="container-x mt-10 border-t border-white/15 pt-6 text-sm text-stone-400">
        © {new Date().getFullYear()} {business.legalName}
      </p>
    </footer>
  );
}
