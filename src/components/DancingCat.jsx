import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">🐱 Dancing Cat 🐱</h1>

      <div className="cat-stage">
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat ${isAnimating ? 'dancing' : 'paused'}`}
        />
      </div>

      <button
        className="control-button"
        onClick={toggleAnimation}
        aria-label={isAnimating ? 'Pause animation' : 'Start animation'}
      >
        {isAnimating ? '⏸️ Pause' : '▶️ Dance!'}
      </button>

      <p className="instruction">
        {isAnimating ? 'Watch the cat dance!' : 'Click to make the cat dance!'}
      </p>
    </div>
  );
}

export default DancingCat;
