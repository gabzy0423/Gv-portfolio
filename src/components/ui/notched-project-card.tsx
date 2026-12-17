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
        <div className="relative aspect-video overflow-hidden rounded-[28px] bg-neutral-100 p-[4%] dark:bg-neutral-900">
          {image && (
            <div className={`relative h-full w-full overflow-hidden rounded-[18px] border border-black/10 shadow-sm dark:border-white/10 ${imageFit === "contain" ? "bg-white" : "bg-surface dark:bg-background"}`}>
              <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 270px, (min-width: 768px) 50vw, 100vw" className={`${imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 ease-in-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none`} />
            </div>
          )}
        </div>
        <div aria-hidden="true" className="absolute bottom-0 right-0 size-14 rounded-tl-[34px] bg-background" />
        {[{ bottom: 56, right: 0 }, { bottom: 0, right: 56 }].map((position, index) => (
          <div key={index} aria-hidden="true" className="absolute size-5" style={{ ...position, background: "radial-gradient(circle at top left, transparent 19.5px, var(--background) 20px)" }} />
        ))}
        <span aria-hidden="true" className="absolute bottom-0 right-0 flex size-11 items-center justify-center rounded-full bg-surface text-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-background group-focus-visible:bg-foreground group-focus-visible:text-background motion-reduce:transition-none">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" />
        </span>
      </div>
      <h3 className="mt-5 font-mono text-base font-semibold tracking-tight text-foreground">{title}</h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
      {children}
    </Link>
  );
}

export default NotchedProjectCard;
