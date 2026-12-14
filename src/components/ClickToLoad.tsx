"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  title: string;
  /** "{width}" in the URL is replaced with the container width in pixels. */
  src: string;
  buttonLabel: string;
  note: string;
  height: number;
  maxWidth?: number;
  /** Load by itself once the visitor scrolls near it. */
  auto?: boolean;
};

/** Holds back a third-party embed until it is needed, keeping the first load fast. */
export function ClickToLoad({ title, src, buttonLabel, note, height, maxWidth, auto = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [url, setUrl] = useState<string | null>(null);

  const load = useCallback(() => {
    const width = Math.min(500, ref.current?.offsetWidth ?? 500);
    setUrl(src.replace("{width}", String(width)));
  }, [src]);

  useEffect(() => {
    const node = ref.current;
    if (!auto || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [auto, load]);

  return (
    <div ref={ref} className="mx-auto w-full" style={{ maxWidth }}>
      {url ? (
        <iframe title={title} src={url} height={height} className="w-full rounded-xl border-0 bg-white" />
      ) : (
        <div
          className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-stone-400 bg-white/70 p-6 text-center text-ink"
          style={{ minHeight: 220 }}
        >
          <button type="button" className="btn btn-outline" onClick={load}>
            {buttonLabel}
          </button>
          <p className="max-w-xs text-sm text-stone-600">{note}</p>
        </div>
      )}
    </div>
  );
}
