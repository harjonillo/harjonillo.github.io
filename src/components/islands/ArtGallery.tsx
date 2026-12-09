import { useRef, useState } from 'react';

export type ArtPiece = {
  title: string;
  // Media and surfaces, e.g. ['acrylic', 'paper'] — never empty.
  medium: string[];
  year?: number;
  image?: string;
};

// Stand-in swatches for pieces without an image, keyed by first medium.
const FALLBACK: Record<string, string> = {
  graphite: '#4A4A4F',
  ink: '#364958',
  watercolor: '#55828B',
  acrylic: '#473D3D',
  oil: '#5E504F',
  digital: '#3E5C6B',
};
const swatch = (piece: ArtPiece) => FALLBACK[piece.medium[0]] ?? '#473D3D';
const label = (piece: ArtPiece) => piece.medium.join(' + ');

export default function ArtGallery({
  pieces,
  media,
}: {
  pieces: ArtPiece[];
  // Filter buttons, in display order — only media some piece actually uses.
  media: string[];
}) {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState<ArtPiece | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (piece: ArtPiece) => {
    setActive(piece);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const shown = pieces.filter((p) => filter === 'all' || p.medium.includes(filter));

  return (
    <>
      <div className="art-filters" role="group" aria-label="Filter by medium">
        {['all', ...media].map((f) => (
          <button
            key={f}
            className={filter === f ? 'on' : ''}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="art-grid">
        {shown.map((piece) => (
          <button
            key={`${label(piece)}-${piece.title}`}
            className="art-item"
            style={{
              backgroundColor: swatch(piece),
              backgroundImage: piece.image ? `url(${piece.image})` : undefined,
            }}
            onClick={() => open(piece)}
          >
            {label(piece)} · {piece.title}
          </button>
        ))}
      </div>

      {/* Native <dialog>: Esc closes and focus is trapped by the browser. */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {active && (
          <figure>
            {active.image ? (
              <img src={active.image} alt={active.title} />
            ) : (
              <div className="lightbox-swatch" style={{ background: swatch(active) }} />
            )}
            <figcaption>
              <span className="meta">
                {label(active)}
                {active.year ? ` · ${active.year}` : ''}
              </span>
              <p>{active.title}</p>
            </figcaption>
          </figure>
        )}
        <button className="lightbox-close" onClick={close} aria-label="Close">
          ×
        </button>
      </dialog>
    </>
  );
}
