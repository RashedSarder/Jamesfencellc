"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectPhoto } from "@/content/gallery";

export function GalleryGrid({ photos }: { photos: ProjectPhoto[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const step = (by: number) => setIndex((current) => (current + by + photos.length) % photos.length);

  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              className="group relative block aspect-4/3 w-full cursor-zoom-in overflow-hidden rounded-lg"
              onClick={() => {
                setIndex(i);
                dialogRef.current?.showModal();
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Project photo"
        className="m-auto w-[min(95vw,60rem)] rounded-xl bg-pine-900 p-3 text-white backdrop:bg-black/80"
        onClick={(event) => event.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="flex justify-end">
          <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <X aria-hidden />
          </button>
        </div>
        <div className="relative mt-2 h-[65dvh]">
          <Image src={photo.src} alt={photo.alt} fill sizes="95vw" className="object-contain" />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button type="button" className="icon-btn" aria-label="Previous photo" onClick={() => step(-1)}>
            <ChevronLeft aria-hidden />
          </button>
          <p aria-live="polite" className="text-center text-sm">
            {photo.caption ?? photo.alt} ({index + 1} of {photos.length})
          </p>
          <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => step(1)}>
            <ChevronRight aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
