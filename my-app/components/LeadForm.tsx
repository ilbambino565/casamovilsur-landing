"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Gracias, ${name}! (placeholder)`);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-4 md:p-5"
    >
      <p className="text-left text-white/90 text-sm mb-3">
        Reserva tu cita para la Feria de Mobilhomes en Barcelona.{" "}
        <span className="font-semibold text-[var(--brand-yellow)]">
          ¡Incluye aperitivo & bebidas!
        </span>
      </p>

      <label className="block text-sm text-white/90 mb-1">Tu nombre</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        placeholder="Escribe tu nombre"
        className="w-full mb-3 rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-white placeholder-white/60 outline-none focus:border-white/60"
      />

      <label className="block text-sm text-white/90 mb-1">Tu mejor email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="correo@ejemplo.com"
        className="w-full mb-4 rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-white placeholder-white/60 outline-none focus:border-white/60"
      />

      <motion.button
        type="submit"
        className="w-full rounded-xl px-4 py-3 font-semibold text-white shadow-lg"
        style={{ background: "var(--brand-green)" }}
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            "0 0 0 rgba(0,0,0,0)",
            "0 0 24px rgba(98,187,70,0.55)",
            "0 0 0 rgba(0,0,0,0)"
          ],
        }}
        transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
        whileHover={{ scale: 1.03 }}
      >
        ¡Quiero participar!
      </motion.button>

      <p className="mt-2 text-[12px] text-white/80">
        Plazas limitadas · Atención 1:1 · Ambiente distendido con aperitivo
      </p>
      <p className="text-[12px] text-white/70">
        Fecha: <strong>11 de octubre</strong> · Barcelona
      </p>
    </form>
  );
}
