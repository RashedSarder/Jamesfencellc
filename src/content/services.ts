import type { FenceArtKind } from "@/components/FenceArt";

export type Service = {
  title: string;
  description: string;
  art: FenceArtKind;
};

/** Fence types and services named in the business's own public description. */
export const fenceTypes: Service[] = [
  {
    title: "Privacy fences",
    description:
      "Close-set boards that screen your yard from the street and the neighbors.",
    art: "privacy",
  },
  {
    title: "Cedar fences",
    description:
      "A natural wood look for front yards, back yards and property lines.",
    art: "cedar",
  },
  {
    title: "Vinyl fences",
    description:
      "A clean, uniform style for homeowners who would rather not paint or stain.",
    art: "vinyl",
  },
  {
    title: "Chain link fences",
    description:
      "A practical, open boundary for pets, play areas and work sites.",
    art: "chain-link",
  },
  {
    title: "Black two-rail fences",
    description:
      "A simple, low rail line that frames acreage and driveways without blocking the view.",
    art: "two-rail",
  },
  {
    title: "Gates",
    description:
      "Walk and drive gates to go with a new fence or an existing one.",
    art: "gate",
  },
];
