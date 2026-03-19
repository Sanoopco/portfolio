import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // The dot snaps instantly
  const dotX = useSpring(cursorX, { stiffness: 2000, damping: 80 });
  const dotY = useSpring(cursorY, { stiffness: 2000, damping: 80 });

  // The ring follows with a pleasant lag
  const ringX = useSpring(cursorX, { stiffness: 180, damping: 22 });
  const ringY = useSpring(cursorY, { stiffness: 180, damping: 22 });

  const [clicked, setClicked] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    // Detect when cursor is over interactive elements
    const handleHoverStart = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        setHovering(true);
      }
    };
    const handleHoverEnd = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleHoverStart);
    document.addEventListener('mouseout', handleHoverEnd);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer ring — lags behind */}
      <motion.div
        className={`${styles.ring} ${hovering ? styles.ringHover : ''} ${clicked ? styles.ringClick : ''} ${hidden ? styles.hidden : ''}`}
        style={{
          translateX: ringX,
          translateY: ringY,
        }}
      />

      {/* Inner dot — snaps instantly */}
      <motion.div
        className={`${styles.dot} ${hovering ? styles.dotHover : ''} ${hidden ? styles.hidden : ''}`}
        style={{
          translateX: dotX,
          translateY: dotY,
          scale: clicked ? 0.7 : 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
