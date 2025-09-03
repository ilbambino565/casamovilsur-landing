"use client";
import { motion } from "framer-motion";
import LeadForm from "./LeadForm";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d },
  viewport: { once: true },
});

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-16 md:pt-20 pb-12
                    overflow-x-hidden [scrollbar-width:none] [&_*::-webkit-scrollbar]:hidden">
      {/* Título y subtítulo */}
      <motion.h1 className="text-4xl md:text-6xl font-extrabold text-center" {...fade(0)}>
        Feria de Mobilhomes en Barcelona
      </motion.h1>

      <motion.p className="mt-3 text-center text-white/90 text-lg md:text-xl" {...fade(0.05)}>
        Citas limitadas · Ofertas exclusivas · Montaje exprés
      </motion.p>

      {/* Perks / chips */}
      <motion.div className="mt-4 flex flex-wrap justify-center gap-2" {...fade(0.07)}>
        {[
          "Aperitivo & bebidas incluidas",
          "Asesoramiento 1:1",
          "Ofertas exclusivas en feria",
        ].map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/30 bg-white/10 text-white px-3 py-1 text-sm backdrop-blur"
          >
            {t}
          </span>
        ))}
      </motion.div>

      {/* Grid principal: formulario izq / Joan der */}
      <div className="mt-8 grid md:grid-cols-2 gap-8 items-center">
        {/* Formulario */}
        <motion.div {...fade(0.1)} className="order-2 md:order-1 w-full max-w-md mx-auto md:mx-0">
          <LeadForm />
        </motion.div>

        {/* Joan (imagen grande) */}
        <motion.div
          {...fade(0.12)}
          className="order-1 md:order-2 relative flex justify-center md:justify-end overflow-visible"
        >
          {/* Glow: en móvil no se sale; en desktop se expande */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 md:-inset-16 lg:-inset-20 -z-10 blur-3xl opacity-60"
            style={{ background: "radial-gradient(closest-side, var(--brand-yellow), transparent 70%)" }}
           />
          {/* Usa tu archivo /public/1.svg. Si usas PNG/JPG, cambia la ruta. */}
          <img
            src="/1.svg"
            alt="Joan — Casa Móvil Sur"
            className="
              w-56 sm:w-64 md:w-80 lg:w-[520px] xl:w-[620px] 2xl:w-[720px]
              h-auto object-contain
              md:-mt-8 lg:-mt-16 xl:-mt-24
            "
          />
        </motion.div>
      </div>
    </section>
  );
}
