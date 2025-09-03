"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MagneticButton({ children, className="", ...props }: any) {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const x = useTransform(mx, v => v * 0.25);
  const y = useTransform(my, v => v * 0.25);
  return (
    <motion.button
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set(e.clientX - (r.left + r.width/2));
        my.set(e.clientY - (r.top + r.height/2));
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ x, y }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
