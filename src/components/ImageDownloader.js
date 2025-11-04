import React from 'react';
import './ImageDownloader.css';

const ImageDownloader = ({ images }) => {
  const handleDownload = (imageUrl, imageName) => {
    // Create a temporary anchor element
    const link = document.createElement('a');
    
    // Get the image name from the URL or use a default name
    const fileName = imageName || imageUrl.split('/').pop() || 'image.jpg';
    
    // Create object URL from the image
    fetch(imageUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        link.download = fileName;
        
        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the URL
        window.URL.revokeObjectURL(url);
      })
      .catch(error => console.error('Error downloading image:', error));
  };

  return (
    <div className="image-downloader">
      <h2 className="downloader-title">Descargar Imágenes</h2>
      <div className="images-grid">
        {images?.map((image, index) => (
          <div key={index} className="image-item">
            <img src={image} alt={`Image ${index + 1}`} className="preview-image" />
            <button
              className="download-button"
              onClick={() => handleDownload(image, `image-${index + 1}.jpg`)}
            >
              Descargar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageDownloader;