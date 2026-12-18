import type { FC } from "react";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
  alt?: string;
  imageClassName?: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
}

const HoverRevealCards: FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
}) => (
  <div
    role="list"
    className={cn(
      "grid w-full grid-cols-1 gap-4 md:grid-cols-3",
      "[&:has(>:focus-visible)>:not(:focus-visible)]:opacity-60",
      "[&:has(>:focus-visible)>:not(:focus-visible)]:blur-[2px]",
      "motion-safe:[&:has(>:focus-visible)>:not(:focus-visible)]:scale-[0.97]",
      "[@media(hover:hover)]:[&:has(>:hover):not(:has(>:focus-visible))>:not(:hover)]:opacity-60",
      "[@media(hover:hover)]:[&:has(>:hover):not(:has(>:focus-visible))>:not(:hover)]:blur-[2px]",
      "motion-safe:[@media(hover:hover)]:[&:has(>:hover):not(:has(>:focus-visible))>:not(:hover)]:scale-[0.97]",
      className,
    )}
  >
    {items.map(({ id, title, subtitle, imageUrl, alt, imageClassName }) => (
      <div
        key={id}
        role="listitem"
        tabIndex={0}
        className={cn(
          "relative isolate flex min-h-80 items-end overflow-hidden rounded-xl bg-slate-800 text-white shadow-lg",
          "motion-safe:transition-[scale,opacity,filter] motion-safe:duration-500 motion-safe:ease-in-out",
          "motion-safe:hover:scale-105 motion-safe:focus-visible:scale-105",
          "hover:z-10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
          cardClassName,
        )}
      >
        <img
          className={cn("absolute inset-0 -z-20 h-full! w-full object-cover", imageClassName)}
          src={imageUrl}
          alt={alt ?? ""}
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/45 via-38% to-transparent" />
        <div className="grid gap-2 p-5 xl:p-6">
          <p className="font-(family-name:--mono) text-xs leading-snug tracking-widest uppercase">
            {subtitle}
          </p>
          <h3 className="font-(family-name:--serif) text-xl font-normal text-balance xl:text-2xl">
            {title}
          </h3>
        </div>
      </div>
    ))}
  </div>
);

export default HoverRevealCards;
