"use client";
import { motion } from "framer-motion";

const faqs = [
  { q: "¿Necesito licencia para instalar un mobilhome?",
    a: "Depende del municipio. Te asesoramos y gestionamos los trámites para evitar problemas." },
  { q: "¿En cuánto tiempo puedo tener mi casa instalada?",
    a: "Plazo medio de 4 a 6 semanas desde la firma, según modelo y ubicación." },
  { q: "¿Ofrecéis financiación?",
    a: "Sí, opciones flexibles hasta 10 años." },
  { q: "¿El transporte está incluido?",
    a: "Sí, transporte e instalación incluidos en el presupuesto final." },
  { q: "¿Tenéis exposición física?",
    a: "Sí, en Málaga, Madrid y Barcelona." },
  { q: "¿Qué garantía tienen los mobilhomes?",
    a: "Garantía en estructura y equipamiento según fabricante." },
];

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
      >
        Preguntas frecuentes
      </motion.h2>

      <div className="mt-8 space-y-4">
        {faqs.map((item, i) => (
          <motion.details
            key={i}
            className="group rounded-lg border p-4"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <summary className="cursor-pointer font-semibold">
              {item.q}
            </summary>
            <p className="mt-2 text-gray-600">{item.a}</p>
          </motion.details>
        ))}
      </div>
    </section>
  );
}
