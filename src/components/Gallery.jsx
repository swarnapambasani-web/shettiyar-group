export function Gallery({ items, onSelect }) {
  return (
    <div className="gallery-mosaic">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          className={`gallery-tile gallery-tile--${item.span || 'span-4'}`}
          onClick={() => onSelect(idx)}
          aria-label={`Open ${item.title} in lightbox`}
        >
          <img
            src={item.thumbnailUrl || item.src}
            alt={`${item.title} — ${item.category}`}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 45vw"
          />
          <div className="gallery-tile__caption">
            <span className="gallery-tile__cat">{item.category}</span>
            <span className="gallery-tile__title">{item.title}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
