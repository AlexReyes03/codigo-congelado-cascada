import { useEffect, useRef } from 'react';
import { animate, useMotionValue, useTransform, motion } from 'framer-motion';

// Animated integer counter — interpolates between previous and next value
// when `value` changes. Used in the challenge header score.
export default function AnimatedScore({ value, className = '' }) {
  const motionVal = useMotionValue(value);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const lastValue = useRef(value);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration: 0.6,
      ease: 'easeOut',
    });
    lastValue.current = value;
    return () => controls.stop();
  }, [motionVal, value]);

  return <motion.span className={className}>{rounded}</motion.span>;
}
