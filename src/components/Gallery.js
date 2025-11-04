import React, { useState, useEffect } from 'react';
import './Gallery.css';

// Cargar dinámicamente todas las imágenes de la carpeta `img`
// Esto permite que la galería use "todas las imágenes" sin importarlas una a una.
const importAll = (r) => r.keys().map(r);
let images = [];
try {
  // require.context busca en ./img (no recursivo) ficheros con extensiones comunes
  const modules = importAll(require.context('./img', false, /\.(jpe?g|png|gif|svg)$/));
  images = modules.map((m, i) => ({ src: m.default || m, alt: `Imagen ${i + 1}` }));
} catch (err) {
  // Si no hay imágenes o require.context falla en otro entorno, dejamos images vacío
  images = [];
}

const Gallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
    // evitar scroll de fondo
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  const prev = (e) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  // Añadir listener de teclado solo cuando el lightbox está abierto
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      }
      if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      }
      if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="gallery-root">
      <h1 className="gallery-title">Galería</h1>
      <div className="gallery-grid">
        {images.map((img, idx) => (
          <button
            key={idx}
            className="gallery-thumb"
            onClick={() => openLightbox(idx)}
            aria-label={`Abrir imagen ${idx + 1}`}
          >
            <img src={img.src} alt={img.alt} />
          </button>
        ))}
      </div>

      {isOpen && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Cerrar">×</button>
          <button className="lightbox-prev" onClick={prev} aria-label="Anterior">‹</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={images[currentIndex].src} alt={images[currentIndex].alt} />
            <div className="lightbox-caption">{`Imagen ${currentIndex + 1} de ${images.length}`}</div>
          </div>
          <button className="lightbox-next" onClick={next} aria-label="Siguiente">›</button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
