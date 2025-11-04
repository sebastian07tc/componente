import React, { useState, useEffect } from 'react';
import './ImageCarousel.css';
// Importar todas las imágenes
import img1 from './img/1.jpg';
import img2 from './img/2.jpeg';
import img3 from './img/3.jpg';
import img4 from './img/4.jpeg';
import img5 from './img/5.jpg';
import img6 from './img/6.jpg';
import img7 from './img/7.jpeg';

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const images = [
    { src: img1, alt: 'Imagen 1' },
    { src: img2, alt: 'Imagen 2' },
    { src: img3, alt: 'Imagen 3' },
    { src: img4, alt: 'Imagen 4' },
    { src: img5, alt: 'Imagen 5' },
    { src: img6, alt: 'Imagen 6' },
    { src: img7, alt: 'Imagen 7' }
  ];

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    }
  };

  const goToSlide = (index) => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(index);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Cambiar imagen cada 5 segundos

    return () => clearInterval(timer);
  }, [currentIndex]);

  // Manejar el fin de la transición
  const handleTransitionEnd = () => {
    setIsTransitioning(false);
  };

  return (
    <div className="carousel-container">
      <button 
        className="carousel-button prev" 
        onClick={prevSlide}
        disabled={isTransitioning}
      >
        ‹
      </button>

      <div className="carousel-content">
        <div 
          className="carousel-track"
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {images.map((image, index) => (
            <div key={index} className="carousel-slide">
              <img 
                src={image.src} 
                alt={image.alt}
                className="carousel-image"
              />
            </div>
          ))}
        </div>
      </div>

      <button 
        className="carousel-button next" 
        onClick={nextSlide}
        disabled={isTransitioning}
      >
        ›
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;