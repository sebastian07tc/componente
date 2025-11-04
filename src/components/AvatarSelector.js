import React, { useState } from 'react';
import './AvatarSelector.css';

const AvatarSelector = ({ images, onSelect, onClose, currentAvatar }) => {
  const [selected, setSelected] = useState(currentAvatar);

  const handleSelect = (imageSrc) => {
    setSelected(imageSrc);
  };

  const handleSave = () => {
    onSelect(selected);
    onClose();
  };

  return (
    <div className="avatar-selector-overlay">
      <div className="avatar-selector">
        <div className="avatar-header">
          <h3>Elige tu foto de perfil</h3>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        
        <div className="avatar-grid">
          {images.map((img, index) => (
            <div
              key={index}
              className={`avatar-option ${selected === img.src ? 'selected' : ''}`}
              onClick={() => handleSelect(img.src)}
            >
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>

        <div className="avatar-footer">
          <button className="cancel-button" onClick={onClose}>Cancelar</button>
          <button 
            className="save-button" 
            onClick={handleSave}
            disabled={!selected}
          >
            Guardar selección
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvatarSelector;