import React, { useEffect, useState } from 'react';

const ITEMS = [
  { src: '/assets/gallery-1.webp', alt: 'HeimOS terminal, neofetch system info', tilt: '-2deg', tall: false },
  { src: '/assets/gallery-2.webp', alt: 'HeimOS media library interface', tilt: '1.5deg', tall: false },
  { src: '/assets/gallery-3.webp', alt: 'HeimOS lock screen over Jal Mahal wallpaper', tilt: '-1deg', tall: true },
  { src: '/assets/gallery-4.webp', alt: 'HeimOS code editor and installer scripts', tilt: '2deg', tall: false },
  { src: '/assets/gallery-5.webp', alt: 'Galaxy themed wallpaper', tilt: '-1.5deg', tall: false },
];

export default function Gallery() {
  const [active, setActive] = useState(null); // { src, alt } | null

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="section-head reveal">
          <span className="eyebrow">A glimpse into HeimOS</span>
          <h2 className="section-title">Crafted with care. <em>Built to inspire.</em></h2>
        </div>

        <div className="divider reveal">
          <span />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
          <span />
        </div>

        <div className="gallery-grid reveal">
          {ITEMS.map((item) => (
            <button
              key={item.src}
              className={`gallery-item tilt-card${item.tall ? ' gallery-item-tall' : ''}`}
              data-full={item.src}
              style={{ '--tilt': item.tilt }}
              onClick={() => setActive(item)}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          ))}
        </div>

        <div className="divider reveal">
          <span />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" /></svg>
          <span />
        </div>
      </section>

      <div className={`lightbox${active ? ' open' : ''}`} id="lightbox" onClick={(e) => { if (e.target.id === 'lightbox') setActive(null); }}>
        <button className="lightbox-close" id="lightboxClose" aria-label="Close" onClick={() => setActive(null)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4l16 16M20 4L4 20" /></svg>
        </button>
        <img src={active?.src ?? ''} alt={active?.alt ?? ''} id="lightboxImg" />
      </div>
    </>
  );
}
