"use client";
import { motion } from "framer-motion";

const items = [
  { t: "Instalación rápida", d: "Montaje ágil y sin obras largas." },
  { t: "Financiación flexible", d: "Opciones a medida según tu caso." },
  { t: "Llave en mano", d: "Nos encargamos de todo el proceso." },
  { t: "Eficiencia energética", d: "Ahorro en consumo y mejor confort." },
  { t: "Garantías reales", d: "Cobertura en estructura y equipos." },
  { t: "Asesoramiento legal", d: "Licencias y trámites sin dolores de cabeza." },
];

export default function Benefits() {
  return (
    <section id="benefits" className="mx-auto max-w-6xl px-4 py-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Por qué elegirnos
      </motion.h2>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, idx) => (
          <motion.div
            key={it.t}
            className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur p-5 hover:bg-white/15 hover:shadow-lg transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="text-xl font-semibold text-white">{it.t}</h3>
            <p className="mt-2 text-white/80">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
