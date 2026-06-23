import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue, useVelocity, useAnimationFrame } from 'framer-motion';

function wrap(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export default function ParallaxText({ children, baseVelocity = 100 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

  const directionFactor = useRef(1);
  useAnimationFrame((time, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap m-0 w-full" style={{ fontFamily: "'poppins-semibold', sans-serif" }}>
      <motion.div
        className="font-semibold flex whitespace-nowrap flex-nowrap"
        style={{ x, fontFamily: "'poppins-semibold', sans-serif" }}
      >
        {[...Array(20)].map((_, i) => (
          <span key={i} className="block mr-12 text-black" style={{ fontFamily: "'poppins-semibold', sans-serif" }}>
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
export { ParallaxText };
