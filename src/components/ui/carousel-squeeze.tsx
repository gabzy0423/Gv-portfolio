"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type SqueezeSlide = {
  id?: string | number;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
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
  duration = 650,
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

  const order = useMemo(() => {
    if (!slides.length) return [];
    return Array.from({ length: slides.length }, (_, offset) => wrap(active + offset, slides.length));
  }, [active, slides.length]);

  if (!slides.length) return null;

  const move = (offset: number) => setActive((current) => wrap(current + offset, slides.length));

  return (
    <div className={cn("w-full", className)}>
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
        role="tablist"
        aria-label={label}
        className="flex w-full gap-2 overflow-hidden rounded-xl"
        style={{ height }}
      >
        {order.map((slideIndex, position) => {
          const slide = slides[slideIndex];
          const isActive = position === 0;
          const width = isActive ? "minmax(0, 7fr)" : "minmax(22px, 1fr)";

          return (
            <button
              key={`${slide.id ?? slideIndex}-${active}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={slide.title}
              onClick={() => setActive(slideIndex)}
              onMouseEnter={() => setActive(slideIndex)}
              className={cn(
                "group relative min-w-0 overflow-hidden rounded-lg border border-line bg-surface text-left outline-none",
                "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive ? "basis-[58%]" : "basis-[8%]",
              )}
              style={{
                flex: `${isActive ? 7 : 1} 1 0%`,
                transition: reducedMotion ? "none" : `flex ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                gridTemplateColumns: width,
              }}
            >
              {slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 60vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <span className="absolute inset-0" style={{ background: slide.background }} aria-hidden="true" />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
              <span className={cn("absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300", isActive ? "opacity-100" : "opacity-0")}>
                <span className="block font-pixel text-xs font-bold uppercase tracking-[0.14em] text-accent">{slide.title}</span>
                <span className="mt-2 block max-w-xl text-xs leading-5 text-white/75">{slide.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="font-pixel text-sm font-bold text-foreground">{slides[active].title}</p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">{slides[active].description}</p>
        </div>
        {slides[active].href && slides[active].action && (
          <a
            href={slides[active].href}
            className="shrink-0 font-pixel text-xs font-semibold text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {slides[active].action} →
          </a>
        )}
      </div>
    </div>
  );
}

export default SqueezeCarousel;
