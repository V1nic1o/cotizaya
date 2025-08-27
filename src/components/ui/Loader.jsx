// src/components/ui/Loader.jsx
import React, { useRef, useEffect } from 'react';
import Lottie from 'lottie-react';
import rotateOrbit from '../../assets/animaciones/Rotate Orbit.json';

const Loader = () => {
  const lottieRef = useRef();

  useEffect(() => {
    // Disminuye la velocidad a 0.5x (más lento)
    lottieRef.current?.setSpeed(0.5);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
      <Lottie
        lottieRef={lottieRef}
        animationData={rotateOrbit}
        loop
        autoplay
        style={{ width: '240px', height: '240px' }}
      />
    </div>
  );
};

export default Loader;