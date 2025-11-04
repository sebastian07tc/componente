import React, { useState } from 'react';
import './App.css';
import Intro from './components/Intro';
import Gallery from './components/Gallery';
import LoginForm from './components/LoginForm';
import AvatarSelector from './components/AvatarSelector';

function App() {
  const [user, setUser] = useState(null);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  const handleLogin = ({ email, password, name, isRegister }) => {
    // Aquí podrías implementar la lógica real de autenticación
    setUser({
      email,
      name: name || email.split('@')[0],
      avatar: avatarUrl
    });
  };

  const handleLogout = () => {
    setUser(null);
    setAvatarUrl(null);
  };

  const handleAvatarSelect = (selectedUrl) => {
    setAvatarUrl(selectedUrl);
    if (user) {
      setUser({ ...user, avatar: selectedUrl });
    }
  };

  return (
    <div className="App">
      {!user ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <div className="user-header">
          <div className="user-info">
            <div 
              className="user-avatar" 
              onClick={() => setShowAvatarSelector(true)}
              style={{ backgroundImage: `url(${user.avatar || '/default-avatar.png'})` }}
            >
              {!user.avatar && 'Elegir foto'}
            </div>
            <span className="user-name">{user.name}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      )}

      {showAvatarSelector && (
        <AvatarSelector
          images={Array.from(document.querySelectorAll('.gallery-thumb img')).map(img => ({
            src: img.src,
            alt: img.alt
          }))}
          onSelect={handleAvatarSelect}
          onClose={() => setShowAvatarSelector(false)}
          currentAvatar={avatarUrl}
        />
      )}

      <Intro />
      <Gallery />
    </div>
  );
}

export default App;
