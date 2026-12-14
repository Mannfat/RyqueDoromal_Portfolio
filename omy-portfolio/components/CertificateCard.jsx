'use client';

import { useEffect, useState } from 'react';

export default function CertificateCard({ image, title, organization, date, alt }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('modal-open');

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('modal-open');
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="cert cert-button"
        onClick={() => setOpen(true)}
        aria-label={`View ${title} certificate`}
        aria-haspopup="dialog"
      >
        <div className="img"><img src={image} alt={alt} /></div>
        <div><b>{title}</b><span className="mute">{organization}<br />{date}</span></div>
      </button>

      {open && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} certificate`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="cert-modal-card">
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close certificate"
              autoFocus
            >
              ×
            </button>
            <img src={image} alt={alt} />
          </div>
        </div>
      )}
    </>
  );
}
