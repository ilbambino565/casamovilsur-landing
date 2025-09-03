"use client";
import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed left-0 right-0 top-0 h-1 z-[60]"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0% 50%",
        background: "linear-gradient(90deg, var(--brand-green), var(--brand-yellow))",
      }}
    />
  );
}