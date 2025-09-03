"use client";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/34XXXXXXXXX" // 👉 pon aquí tu número real con prefijo
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-500 transition"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, scale: [1, 1.1, 1] }}
      transition={{
        delay: 0.6,
        duration: 1.8,
        repeat: Infinity,
        repeatType: "loop"
      }}
    >
      <MessageCircle size={28} />
    </motion.a>
  );
}
