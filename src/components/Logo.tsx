import { business } from "@/lib/site";

/** Text wordmark with a picket mark. Replace with the official logo file when available. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="8" className="fill-cedar-700" />
        <path d="M8 33V13l4-5 4 5v20zM18 33V11l4-5 4 5v22zM28 33V13l4-5 4 5v20z" fill="#fff" transform="translate(-2)" />
        <path d="M4 19h32M4 27h32" stroke="#fff" strokeWidth="2.5" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-wide uppercase sm:text-2xl">
          James Construction
        </span>
        <span className="block text-[0.7rem] font-semibold tracking-[0.28em] uppercase opacity-80 sm:text-xs">
          and Fencing
        </span>
        <span className="sr-only">, {business.address.city}, {business.address.state}</span>
      </span>
    </span>
  );
}
