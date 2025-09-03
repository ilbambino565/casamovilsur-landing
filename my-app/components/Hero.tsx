"use client";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

export default function Hero() {
  return (
    <section
      className="relative mx-auto max-w-6xl px-4 pt-24 pb-20 text-center rounded-2xl"
      style={{
        background:
          "linear-gradient(135deg, var(--brand-blue-dark), var(--brand-blue-light))",
        color: "#fff",
      }}
    >
      {/* degradado aparece suave */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      <motion.h1 className="text-4xl md:text-6xl font-bold leading-tight" {...fadeUp(0)}>
        Feria de Mobilhomes en Barcelona
      </motion.h1>

      <motion.p className="mt-4 text-lg md:text-xl text-white/90" {...fadeUp(0.1)}>
        Ofertas exclusivas solo en feria. Reserva tu cita y descubre modelos, financiación y
        montaje exprés.
      </motion.p>

      <motion.div className="mt-8 flex justify-center gap-4" {...fadeUp(0.2)}>
        <a
          href="https://wa.me/34XXXXXXXXX"
          className="px-6 py-3 rounded-xl font-semibold transition"
          style={{ background: "var(--brand-green)", color: "#fff" }}
        >
          Reserva tu cita ahora
        </a>
        <a
          href="#benefits"
          className="px-6 py-3 rounded-xl border bg-white text-[color:var(--brand-blue-dark)] hover:bg-[color:var(--neutral-light)] transition"
        >
          Ver ventajas
        </a>
      </motion.div>

      <motion.div
        className="mt-6 inline-block rounded-full border px-4 py-2 text-sm bg-white/80 backdrop-blur"
        style={{ borderColor: "var(--brand-blue-dark)", color: "var(--brand-blue-dark)" }}
        {...fadeUp(0.3)}
      >
        Barcelona · dd–mm–2025 · Recinto (ajustar)
      </motion.div>
    </section>
  );
}
