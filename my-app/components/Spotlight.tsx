"use client";
import { useState } from "react";

export default function Spotlight({ className="" }) {
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  return (
    <div
      onMouseMove={(e) => {
        const r = (e.target as HTMLElement).getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setPos({ x: -9999, y: -9999 })}
      className={`relative ${className}`}
      style={{
        background:
          `radial-gradient(600px circle at ${pos.x}px ${pos.y}px,
            rgba(255,255,255,.15), transparent 40%)`
      }}
    />
  );
}

