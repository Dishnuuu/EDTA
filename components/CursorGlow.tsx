import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CursorGlow: React.FC = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 120);
      mouseY.set(e.clientY - 120);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      className="fixed w-[240px] h-[240px] rounded-full pointer-events-none z-[4]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.25 }}   // softer glow
    >
      <div
        className="w-full h-full rounded-full blur-[60px]"
        style={{
          background: "radial-gradient(circle, rgba(196,154,72,0.25), rgba(0,0,0,0))",
        }}
      />
    </motion.div>
  );
};

export default CursorGlow;
