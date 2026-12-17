"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type SqueezeSlide = {
  id?: string | number;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  background?: string;
  action?: string;
  href?: string;
};

export type SqueezeCarouselProps = {
  slides: SqueezeSlide[];
  defaultIndex?: number;
  height?: number | string;
  duration?: number;
  controls?: boolean;
  label?: string;
  className?: string;
};

const wrap = (index: number, count: number) => ((index % count) + count) % count;

export function SqueezeCarousel({
  slides,
  defaultIndex = 0,
  height = "clamp(220px, 36vw, 340px)",
  duration = 1000,
  controls = true,
  label = "Featured projects",
  className,
}: SqueezeCarouselProps) {
  const [active, setActive] = useState(() => wrap(defaultIndex, Math.max(slides.length, 1)));
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!slides.length) return null;

  const move = (offset: number) => setActive((current) => wrap(current + offset, slides.length));

  return (
    <div
      className={cn("w-full", className)}
      onMouseLeave={() => setActive(wrap(defaultIndex, slides.length))}
    >
      {controls && slides.length > 1 && (
        <div className="mb-4 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => move(-1)}
            className="grid size-9 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => move(1)}
            className="grid size-9 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            →
          </button>
        </div>
      )}

      <div
        role="group"
        aria-label={label}
        className="flex w-full gap-2 overflow-hidden rounded-xl"
        style={{ height }}
      >
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === active;

          return (
            <div
              key={slide.id ?? slideIndex}
              className={cn(
                "group relative min-w-0 overflow-hidden rounded-lg border border-line",
                slide.imageFit === "contain" && isActive ? "bg-white" : "bg-surface",
              )}
              onMouseEnter={() => setActive(slideIndex)}
              style={{
                flex: `${isActive ? 7 : 1} 1 0%`,
                transition: reducedMotion ? "none" : `flex ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
              }}
            >
              <button
                type="button"
                aria-label={slide.title}
                aria-pressed={isActive}
                onClick={() => setActive(slideIndex)}
                className="absolute inset-0 z-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
              >
                {slide.image ? (
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 60vw, 90vw"
                    className={cn(
                      "transition-transform duration-700 ease-out",
                      slide.imageFit === "contain"
                        ? isActive ? "object-contain scale-100" : "object-cover scale-[1.08]"
                        : "object-cover group-hover:scale-[1.03]",
                    )}
                  />
                ) : (
                  <span className="absolute inset-0" style={{ background: slide.background }} aria-hidden="true" />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
              </button>
              {isActive && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5">
                  <p className="font-pixel text-xs font-bold uppercase tracking-[0.14em] text-accent">{slide.title}</p>
                  {slide.description && <p className="mt-2 block max-w-xl text-xs leading-5 text-white/75">{slide.description}</p>}
                  {slide.href && (
                    <Link href={slide.href} className="pointer-events-auto mt-3 inline-flex text-xs font-semibold text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                      {slide.action ?? "View project"}
                    </Link>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default SqueezeCarousel;
