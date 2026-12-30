import { cn } from "@/lib/utils";

export interface CardItem {
  id: string;
  title: string;
  subtitle: string;
  alt: string;
  wide?: boolean;
}

export default function PhotoGallery({ items }: { items: CardItem[] }) {
  return (
    <>
      <ul className="photo-gallery grid grid-cols-1 gap-3 md:grid-cols-6 md:gap-4" aria-label="Galeria de fotos de Welber Soares">
        {items.map(({ id, title, subtitle, alt, wide }) => (
          <li key={id} className={cn("min-w-0", wide ? "md:col-span-3" : "md:col-span-2")}>
            <a className="gallery-card" href={`assets/img/galeria/${id}.webp`} aria-label={`Ampliar foto — ${title}, ${subtitle}`}>
              <img src={`assets/img/galeria/${id}-mini.webp`} alt={alt} loading="lazy" decoding="async" />
              <span className="gallery-label">
                <span className="eyebrow">{subtitle}</span>
                <span className="gallery-title">{title}</span>
              </span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <dialog id="gallery-viewer" aria-label="Foto ampliada" data-lenis-prevent="">
        <form method="dialog">
          <button aria-label="Fechar foto" type="submit">×</button>
        </form>
        <img alt="" />
        <div className="gallery-controls">
          <button type="button" aria-label="Foto anterior">←</button>
          <p aria-live="polite" aria-atomic="true" />
          <button type="button" aria-label="Próxima foto">→</button>
        </div>
      </dialog>
    </>
  );
}
