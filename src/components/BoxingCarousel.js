import React, { useState, useEffect } from 'react';
import './BoxingCarousel.css';

const BoxingCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      url: "/images/ancient-boxing.jpg",
      title: "Boxeo en la Antigua Grecia",
      description: "El origen del boxeo en los Juegos Olímpicos antiguos"
    },
    {
      url: "/images/queensberry-rules.jpg",
      title: "Reglas de Queensberry",
      description: "Las reglas que modernizaron el boxeo"
    },
    {
      url: "/images/jack-johnson.jpg",
      title: "Jack Johnson",
      description: "El primer campeón mundial de peso pesado afroamericano"
    },
    {
      url: "/images/young-ali.jpg",
      title: "Muhammad Ali",
      description: "La leyenda más grande del boxeo"
    },
    {
      url: "/images/tyson-holyfield.jpg",
      title: "Tyson vs Holyfield",
      description: "Uno de los momentos más controversiales del boxeo"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Cambia la imagen cada 5 segundos

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-container">
      <button className="carousel-button prev" onClick={prevSlide}>
        &lt;
      </button>
      
      <div className="carousel-content">
        <img 
          src={images[currentIndex].url} 
          alt={images[currentIndex].title}
          className="carousel-image"
        />
        <div className="carousel-info">
          <h2>{images[currentIndex].title}</h2>
          <p>{images[currentIndex].description}</p>
        </div>
      </div>

      <button className="carousel-button next" onClick={nextSlide}>
        &gt;
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default BoxingCarousel;