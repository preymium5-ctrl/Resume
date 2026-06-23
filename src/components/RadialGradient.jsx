import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';

export default function RadialGradient({ scale = 'scale-100', opacity = 'opacity-100', position = '', overflow = '' }) {
  const [posX, setPosX] = useState(50);
  const [posY, setPosY] = useState(50);
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const xPercent = Math.round((e.clientX / width) * 100);
      const yPercent = Math.round((e.clientY / height) * 100);
      setPosX(xPercent);
      setPosY(yPercent);
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const gradientStyle = {
    background: `radial-gradient(at ${posX}% ${posY}%, #ff6a3d, ${theme === 'light' ? '#9daaf2' : '#0c1220'})`
  };

  return (
    <div 
      className={`radial-gradient-styling absolute ${position} left-0 h-full w-full -z-[1] ${opacity} ${scale} ${overflow}`}
      style={gradientStyle}
    />
  );
}
