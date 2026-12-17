"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Screenshot = { src: string; alt: string };

export function ProjectImageCarousel({
  images,
  title,
  href,
}: {
  images: Screenshot[];
  title: string;
  href?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!images.length) return null;

  const move = (offset: number) => {
    setActiveIndex((index) => (index + offset + images.length) % images.length);
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-white shadow-lg">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${title} website`}
        className="group relative block aspect-[1.9/1] overflow-hidden bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div
          className="absolute inset-0 flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={image.src} aria-hidden={index !== activeIndex} className="relative h-full w-full shrink-0 bg-neutral-100">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/0 text-sm font-semibold text-white opacity-0 transition-colors duration-300 group-hover:bg-black/45 group-hover:opacity-100 group-focus-visible:bg-black/45 group-focus-visible:opacity-100">
          Visit website
        </span>
      </a>

      {images.length > 1 && (
        <>
          <div className="absolute bottom-3 right-3 z-10 flex gap-2">
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() => move(-1)}
              className="grid size-11 place-items-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => move(1)}
              className="grid size-11 place-items-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="absolute bottom-5 left-4 z-10 rounded-full bg-black/70 px-3 py-1 font-mono text-xs text-white" aria-live="polite">
            {activeIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
}
