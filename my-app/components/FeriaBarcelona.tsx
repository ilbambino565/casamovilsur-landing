"use client";
import { motion } from "framer-motion";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d },
  viewport: { once: true, margin: "-80px" },
});

export default function FeriaBarcelona() {
  return (
    <section
      id="feria"
      className="relative mx-auto max-w-6xl px-4 py-16 rounded-3xl overflow-hidden"
      style={{ background: "var(--neutral-light)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(closest-side, var(--brand-blue-light), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(closest-side, var(--brand-yellow), transparent)" }}
      />

      <motion.h2 className="text-3xl md:text-4xl font-bold text-center" {...fade(0)}>
        Barcelona · Feria de Mobilhomes
      </motion.h2>

      <motion.div className="mt-4 flex flex-wrap justify-center gap-2" {...fade(0.05)}>
        {[
          "Fecha: 11 de octubre",
          "Recinto: (ajustar nombre exacto)",
          "Ofertas exclusivas solo en feria",
        ].map((t) => (
          <span
            key={t}
            className="rounded-full border px-4 py-1 text-sm bg-white/85 backdrop-blur"
            style={{ borderColor: "var(--brand-blue-dark)", color: "var(--brand-blue-dark)" }}
          >
            {t}
          </span>
        ))}
      </motion.div>

      <div className="mt-10 grid lg:grid-cols-2 gap-8 items-start">
        <motion.div {...fade(0.1)} className="space-y-5">
          <h3 className="text-xl font-semibold" style={{ color: "var(--brand-blue-dark)" }}>
            Qué encontrarás
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Modelos en exposición y asesoramiento 1:1</li>
            <li>• Financiación explicada al detalle</li>
            <li>• Instalación y licencias sin complicaciones</li>
            <li>• Descuentos solo durante la feria</li>
          </ul>

          <div className="pt-2">
            <h4 className="font-semibold">Agenda (orientativa)</h4>
            <ul className="mt-2 text-gray-700">
              <li>10:00 — Apertura y bienvenida</li>
              <li>12:00 — Demostración "Llave en mano"</li>
              <li>17:00 — Financiación y dudas frecuentes</li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/34XXXXXXXXX"
              className="px-6 py-3 rounded-xl text-white font-semibold transition"
              style={{ background: "var(--brand-green)" }}
            >
              Reservar cita en la feria
            </a>
            <a
              href="#faq"
              className="px-6 py-3 rounded-xl border hover:bg-white transition"
              style={{ borderColor: "var(--brand-blue-dark)", color: "var(--brand-blue-dark)" }}
            >
              Ver preguntas frecuentes
            </a>
          </div>
        </motion.div>

        <motion.div {...fade(0.15)} className="rounded-2xl overflow-hidden border bg-white">
          <iframe
            title="Ubicación Feria Barcelona"
            src="https://www.google.com/maps?q=Fira+Barcelona+Gran+Via&hl=es&z=14&output=embed"
            className="w-full h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="p-3 border-t bg-white">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Fira+Barcelona+Gran+Via"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium"
              style={{ color: "var(--brand-blue-dark)" }}
            >
              Cómo llegar en Google Maps →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

