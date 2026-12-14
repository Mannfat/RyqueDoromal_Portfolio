'use client';

import { useEffect, useState } from 'react';

export default function JournalPhoto({ src, alt, photos }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const images = photos && photos.length ? photos : [{ src, alt }];
  const currentImage = images[index];

  function showPrevious() {
    setIndex((current) => (current - 1 + images.length) % images.length);
  }

  function showNext() {
    setIndex((current) => (current + 1) % images.length);
  }

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + images.length) % images.length);
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % images.length);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('modal-open');

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('modal-open');
    };
  }, [open, images.length]);

  return (
    <>
      <div className={images.length > 1 ? 'journal-carousel' : undefined}>
        <button
          type="button"
          className="journal-photo-trigger"
          onClick={() => setOpen(true)}
          aria-label={`View full-size image: ${currentImage.alt}`}
          aria-haspopup="dialog"
        >
          <img src={currentImage.src} alt={currentImage.alt} />
          <span className="journal-photo-hint" aria-hidden="true">View image</span>
        </button>
        {images.length > 1 && (
          <>
            <button type="button" className="journal-photo-nav previous" onClick={showPrevious} aria-label="Previous photo">&lt;</button>
            <button type="button" className="journal-photo-nav next" onClick={showNext} aria-label="Next photo">&gt;</button>
            <span className="journal-photo-count" aria-live="polite">{index + 1} / {images.length}</span>
          </>
        )}
      </div>

      {open && (
        <div
          className="journal-photo-modal"
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.alt}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="journal-photo-modal-card">
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close image"
              autoFocus
            >
              ×
            </button>
            {images.length > 1 && (
              <>
                <button type="button" className="journal-photo-nav previous" onClick={showPrevious} aria-label="Previous photo">&lt;</button>
                <button type="button" className="journal-photo-nav next" onClick={showNext} aria-label="Next photo">&gt;</button>
                <span className="journal-photo-count" aria-live="polite">{index + 1} / {images.length}</span>
              </>
            )}
            <img src={currentImage.src} alt={currentImage.alt} />
          </div>
        </div>
      )}
    </>
  );
}
