"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Use framer-motion values for smooth physics
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Add spring physics for a premium feel
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only run on desktop/devices with a precise pointer
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Add global style to hide default cursor
    document.documentElement.classList.add("hide-cursor");

    // Add hover listeners to all interactive elements
    const handleInteractiveEnter = () => setIsHovered(true);
    const handleInteractiveLeave = () => setIsHovered(false);

    const setupInteractiveElements = () => {
      const interactives = document.querySelectorAll("a, button, input, textarea, select, [role='button'], .interactive");
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", handleInteractiveEnter);
        el.addEventListener("mouseleave", handleInteractiveLeave);
      });
    };

    // Setup initial elements
    setupInteractiveElements();

    // Use MutationObserver to attach events to dynamically added elements
    const observer = new MutationObserver(() => setupInteractiveElements());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.documentElement.classList.remove("hide-cursor");
      observer.disconnect();
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null; // Don't render on touch devices
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      >
        {/* Main Cursor Core */}
        <motion.div
          animate={{
            width: isHovered ? 60 : 20,
            height: isHovered ? 60 : 20,
            backgroundColor: isHovered ? "rgba(6, 182, 212, 0.1)" : "rgba(139, 92, 246, 0.8)",
            border: isHovered ? "1px solid rgba(6, 182, 212, 0.5)" : "0px solid transparent",
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-full shadow-[0_0_15px_rgba(139,92,246,0.6)] flex items-center justify-center backdrop-blur-sm"
        >
          {/* Inner Core */}
          <motion.div 
            animate={{
              scale: isHovered ? 0 : 1,
              opacity: isHovered ? 0 : 1,
            }}
            className="w-2 h-2 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>
    </>
  );
}
