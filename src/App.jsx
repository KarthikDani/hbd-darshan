import React, { useState, useRef } from 'react';
import UbuntuTerminal from './components/UbuntuTerminal';
import Envelope from './components/Envelope';
import BirthdayCake from './components/BirthdayCake';
import GiftBoxes from './components/GiftBoxes';
import MemoryGallery from './components/MemoryGallery';
import DriftingPolaroids from './components/DriftingPolaroids';
import Footer from './components/Footer';
import './styles/global.css';
import songFile from './assets/song.mp3';

function App() {
  const [stage, setStage] = useState('terminal'); // terminal | envelope | letter | cake | polaroid_game | gifts | memories
  const audioRef = useRef(null);
  const songAudioRef = useRef(null);

  const handleTerminalComplete = () => {
    setStage('envelope');
  };

  const handleEnvelopeOpen = () => {
    setStage('letter');
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio autoplay blocked:', e));
    }
  };

  const handleCandlesBlownPlayback = () => {
    // Stop the upbeat Kannada envelope track so they don't overlap
    if (audioRef.current) {
      audioRef.current.pause();
    }
    // Play the Mahavatar Narsimha track
    if (songAudioRef.current) {
      songAudioRef.current.play().catch(e => console.log('Audio autoplay blocked:', e));
    }
  };

  const handleNextToCake = () => setStage('cake');
  const handleCakeBlown = () => setStage('polaroid_game');
  const handlePolaroidsCaught = () => setStage('gifts');
  const handleGiftsOpened = () => setStage('memories');

  return (
    <div className="app-container">
      <audio ref={audioRef} loop>
        <source src="/kannada-music.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={songAudioRef} src={songFile} />

      {stage === 'terminal' && <UbuntuTerminal onComplete={handleTerminalComplete} />}

      {stage === 'envelope' && <Envelope onOpen={handleEnvelopeOpen} />}

      {stage === 'letter' && (
        <div className="main-content">
          <section className="letter-section" style={{ minHeight: '80vh' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--accent-color)' }}>Darshan,</h1>
            <p>
              Happy Birthday! I wanted to make something truly special for you to celebrate today.
            </p>
            <p>
              Remember the days when we lived in adjacent rooms in college? All those late nights, endless conversations, and unforgettable memories. We sure have come a long way since then, but the bond remains stronger than ever.
            </p>
            <p>
              You've always had this incredibly warm, calming presence—truly living up to the "Panda" aesthetic! I hope this year brings you as much joy, peace, and success as you bring to everyone around you. Keep being the amazing friend you've always been.
            </p>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <button className="continue-btn" onClick={handleNextToCake}>There's more... ✨</button>
            </div>
          </section>
        </div>
      )}

      {stage === 'cake' && (
        <div className="main-content">
          <BirthdayCake onComplete={handleCakeBlown} onCandlesBlown={handleCandlesBlownPlayback} />
        </div>
      )}

      {stage === 'polaroid_game' && (
        <div className="main-content">
          <DriftingPolaroids onComplete={handlePolaroidsCaught} />
        </div>
      )}

      {stage === 'gifts' && (
        <div className="main-content">
          <GiftBoxes onComplete={handleGiftsOpened} />
        </div>
      )}

      {stage === 'memories' && (
        <div className="main-content">
          <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100 }}>
            <button className="continue-btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => setStage('gifts')}>
              ← Back to Gifts
            </button>
          </div>
          <MemoryGallery />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
