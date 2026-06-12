import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

export default function CustomCursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const ringSpringX = useSpring(ringX, springConfig);
  const ringSpringY = useSpring(ringY, springConfig);

  useEffect(() => {
    if (isMobile()) return;

    const handleMove = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleHoverStart = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover], input, textarea')) {
        document.querySelector('.cursor-ring')?.classList.add('hovering');
      }
    };
    const handleHoverEnd = () => {
      document.querySelector('.cursor-ring')?.classList.remove('hovering');
    };
    const handleDown = () => document.querySelector('.cursor-ring')?.classList.add('clicking');
    const handleUp = () => document.querySelector('.cursor-ring')?.classList.remove('clicking');

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleHoverStart);
    window.addEventListener('mouseout', handleHoverEnd);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleHoverStart);
      window.removeEventListener('mouseout', handleHoverEnd);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (typeof window !== 'undefined' && isMobile()) return null;

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
      <motion.div className="cursor-ring" style={{ x: ringSpringX, y: ringSpringY }} />
    </>
  );
}
