import { motion, useScroll, useSpring } from 'motion/react';

interface ScrollProgressBarProps {
  reducedMotion?: boolean;
}

export default function ScrollProgressBar({
  reducedMotion = false,
}: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left pointer-events-none bg-gradient-to-r from-[#3478E5] via-[#76AAFF] to-[#76AAFF] shadow-[0_0_10px_rgba(118,170,255,0.7)]"
      style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
    />
  );
}
