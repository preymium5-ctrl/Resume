import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress({ position = 'left', color = 'orange', height = 10, smoothness = true }) {
  const { scrollYProgress } = useScroll();
  const [originX, setOriginX] = useState('0%');
  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (position === 'left') setOriginX('0%');
    else if (position === 'center') setOriginX('50%');
    else if (position === 'right') setOriginX('100%');
  }, [position]);

  const styleProgress = smoothness ? { scaleX: springProgress } : { scaleX: scrollYProgress };

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        ...styleProgress,
        height,
        backgroundColor: `var(--${color})`,
        originX,
      }}
    />
  );
}
