import { useAnimate } from 'motion/react';
import { useRef } from 'react';
import './App.css';

function App() {
  const [scope, animate] = useAnimate();
  const isAnimatingRef = useRef(false);

  const handleClick = (e) => {
    // Get click position relative to viewport
    const x = e.clientX;
    const y = e.clientY;

    // Circle diameter is 50px, so offset by 25px to center it on click
    const targetX = x - 25;
    const targetY = y - 25;

    // Animate the circle to the new position
    // Calling animate() again automatically interrupts the previous animation
    animate(
      scope.current,
      { x: targetX, y: targetY },
      {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        mass: 3,
      }
    );

    // Visual feedback
    if (!isAnimatingRef.current) {
      isAnimatingRef.current = true;
    }
  };

  return (
    <div className="container" onClick={handleClick}>
      <div className="instructions">
        <h1>Interruptible Spring Animation</h1>
        <p>Click anywhere to move the circle</p>
        <p className="hint">Try clicking rapidly to see smooth interruption!</p>
        <div className="physics-info">
          <span>Spring Physics:</span>
          <span>Stiffness: 100 | Damping: 15 | Mass: 3</span>
        </div>
      </div>
      
      <div ref={scope} className="circle"></div>
    </div>
  );
}

export default App;

