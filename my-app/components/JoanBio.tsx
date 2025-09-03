"use client";
import { motion } from "framer-motion";

export default function JoanBio() {
  return (
    <section id="joan-bio" className="mx-auto max-w-6xl px-4 py-16 overflow-x-hidden">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* IMAGEN IZQUIERDA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-80px" }}
          className="relative flex justify-center md:justify-start overflow-x-hidden md:-ml-12 lg:-ml-20 xl:-ml-24"
        >
          <div
            aria-hidden
            className="absolute inset-0 md:-inset-20 -z-10 blur-3xl opacity-60 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0"
            style={{ background: "radial-gradient(closest-side, var(--brand-yellow), transparent 70%)" }}
          />
          <img
            src="/3.svg"  /* cambia a /3.svg si tu archivo se llama así */
            alt="Joan — Casa Móvil Sur"
            className="w-[88vw] max-w-[90vw] md:w-[48vw] md:max-w-[900px] h-auto object-contain"
          />
        </motion.div>

        {/* TEXTO + CTA DERECHA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur px-3 py-1 text-sm mb-4">
            <span className="font-semibold">Joan</span>
            <span className="text-white/70">· Socio y especialista en mobilhomes</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold">Conoce a Joan</h2>

          <div className="mt-4 space-y-4 text-white/90 leading-relaxed">
            <p>
              <strong>Soy Joan</strong> — socio de CasaMóvilSur y especialista en mobilhomes. Crecí entre rutas y
              montajes junto a mi padre Juan, hoy CEO de Zelsa Logística, empresa referente en transporte de mobilhomes
              en España. Desde muy joven pasé de ayudar en los convoyes a liderar proyectos de importación, instalación
              y venta.
            </p>
            <p>
              Mi propósito es claro: dar una salida real y asequible al problema de acceso a la vivienda, acercando
              hogares eficientes, rápidos de instalar y adaptados a cada presupuesto. Amo la naturaleza y los animales, y
              creo en un estilo de vida más libre y conectado con el entorno.
            </p>
            <p>
              Con <strong>+2.000 mobilhomes entregadas y vendidas</strong>, seguimos mejorando procesos logísticos,
              montajes sin sorpresas y una experiencia de cliente basada en <strong>seguridad</strong>,{" "}
              <strong>rapidez</strong> y <strong>transparencia</strong>.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://wa.me/34XXXXXXXXX"
              className="px-6 py-3 rounded-xl font-semibold text-white"
              style={{ background: "var(--brand-green)" }}
            >
              Habla con Joan por WhatsApp
            </a>
            <a
              href="#feria"
              className="px-6 py-3 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 transition text-white"
            >
              Ver detalles de la feria
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
