import Image, { type StaticImageData } from "next/image";
import { textLink } from "@/components/ui/styles";

interface ZoomFigureProps {
  src: StaticImageData;
  alt: string;
  credit: string;
  /** Text of the link that opens the original file, so small print can be zoomed on phones. */
  open: string;
  sizes: string;
  className?: string;
}

/** A detailed chart with its credit line and a link to the full-size file. */
export function ZoomFigure({ src, alt, credit, open, sizes, className }: ZoomFigureProps) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        sizes={sizes}
        className="w-full rounded-xl shadow-panel outline outline-1 -outline-offset-1 outline-ink/10"
      />
      <figcaption className="mt-3 text-[length:var(--text-sm)] text-ink-3">
        <span className="block max-w-[75ch]">{credit}</span>
        <a href={src.src} className={textLink}>
          {open}
        </a>
      </figcaption>
    </figure>
  );
}
