"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Screenshot = { src: string; alt: string; width?: number; height?: number };

export function ProjectImageCarousel({
  images,
  title,
  href,
  layout = "landscape",
  fit = "cover",
}: {
  images: Screenshot[];
  title: string;
  href?: string;
  layout?: "landscape" | "mobile";
  fit?: "cover" | "contain";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!images.length) return null;
  const isMobile = layout === "mobile";
  const activeImage = images[activeIndex];
  const aspectRatio = activeImage.width && activeImage.height ? `${activeImage.width} / ${activeImage.height}` : undefined;

  const move = (offset: number) => {
    setActiveIndex((index) => (index + offset + images.length) % images.length);
  };
  const frameClass = `group relative block overflow-hidden bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background ${isMobile ? "rounded-[1.5rem]" : ""} ${aspectRatio ? "" : isMobile ? "aspect-[9/19]" : "aspect-[1.9/1]"}`;
  const slideWidth = 100 / images.length;
  const slideTrack = (
    <div
      className="absolute left-0 top-0 flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
      style={{ width: `${images.length * 100}%`, transform: `translateX(-${activeIndex * slideWidth}%)` }}
    >
      {images.map((image, index) => (
        <div key={image.src} aria-hidden={index !== activeIndex} className="relative h-full shrink-0 bg-neutral-100" style={{ width: `${slideWidth}%` }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading={index === activeIndex ? "eager" : "lazy"}
            sizes={isMobile ? "330px" : "(min-width: 1024px) 896px, 100vw"}
            className={fit === "contain" ? "object-contain" : "object-cover"}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className={isMobile ? "mx-auto w-full max-w-[330px]" : "relative overflow-hidden rounded-xl border border-line bg-white shadow-lg"}>
      <div className={isMobile ? "overflow-hidden rounded-[2rem] border-[8px] border-neutral-900 bg-neutral-900 p-1 shadow-xl" : ""}>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" aria-label={`Visit ${title} website`} className={frameClass} style={aspectRatio ? { aspectRatio } : undefined}>
            {slideTrack}
            <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/0 text-sm font-semibold text-white opacity-0 transition-colors duration-300 group-hover:bg-black/45 group-hover:opacity-100 group-focus-visible:bg-black/45 group-focus-visible:opacity-100">
              Visit website
            </span>
          </a>
        ) : (
          <div className={frameClass} style={aspectRatio ? { aspectRatio } : undefined}>{slideTrack}</div>
        )}
      </div>

      {images.length > 1 && (
        <>
          {!isMobile && (
            <span className="absolute bottom-5 left-4 z-10 rounded-full bg-black/70 px-3 py-1 font-mono text-xs text-white" aria-live="polite">
              {activeIndex + 1} / {images.length}
            </span>
          )}
          <div className={isMobile ? "mt-3 flex items-center justify-center gap-4" : "absolute bottom-3 right-3 z-10 flex gap-2"}>
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() => move(-1)}
              className={`grid size-11 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 ${isMobile ? "bg-surface text-foreground hover:bg-foreground/10 focus-visible:ring-accent" : "bg-black/75 text-white hover:bg-black focus-visible:ring-white"}`}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            {isMobile && (
              <span className="min-w-12 text-center font-mono text-xs text-muted" aria-live="polite">
                {activeIndex + 1} / {images.length}
              </span>
            )}
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => move(1)}
              className={`grid size-11 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 ${isMobile ? "bg-surface text-foreground hover:bg-foreground/10 focus-visible:ring-accent" : "bg-black/75 text-white hover:bg-black focus-visible:ring-white"}`}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
