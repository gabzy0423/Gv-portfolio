import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  children?: ReactNode;
}

export function NotchedProjectCard({ href, title, description, image, imageAlt = "", imageFit = "cover", children }: NotchedProjectCardProps) {
  return (
    <Link href={href} className="group flex min-w-0 flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background">
      <div className="relative">
        <div className={`relative aspect-[4/3] overflow-hidden rounded-[28px] ${imageFit === "contain" ? "bg-white" : "bg-surface"}`}>
          {image && <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 270px, (min-width: 768px) 50vw, 100vw" className={imageFit === "contain" ? "object-contain" : "object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"} />}
        </div>
        <div aria-hidden="true" className="absolute bottom-0 right-0 size-[72px] rounded-tl-[44px] bg-background" />
        {[{ bottom: 72, right: 0 }, { bottom: 0, right: 72 }].map((position, index) => (
          <div key={index} aria-hidden="true" className="absolute size-6" style={{ ...position, background: "radial-gradient(circle at top left, transparent 23.5px, var(--background) 24px)" }} />
        ))}
        <span aria-hidden="true" className="absolute bottom-0 right-0 flex size-14 items-center justify-center rounded-full bg-surface text-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background group-focus-visible:bg-foreground group-focus-visible:text-background motion-reduce:transition-none">
          <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
        </span>
      </div>
      <h3 className="mt-5 font-mono text-base font-semibold tracking-tight text-foreground">{title}</h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
      {children}
    </Link>
  );
}

export default NotchedProjectCard;
