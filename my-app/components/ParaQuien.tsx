"use client";
import { motion } from "framer-motion";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: d },
  viewport: { once: true, margin: "-80px" },
});

export default function ParaQuien() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      {/* ¿Para quién…? */}
      <motion.h2 className="text-2xl md:text-3xl font-extrabold text-white text-center" {...fade(0)}>
        ¿Para quién es esta <span className="text-[var(--brand-yellow)]">FERIA</span>?
      </motion.h2>

      <motion.p className="mt-3 text-white/90 text-center" {...fade(0.05)}>
        Para cualquiera que busque una <span className="font-semibold text-[var(--brand-yellow)]">solución real, rápida y asequible</span> de vivienda u ocio:
      </motion.p>

      <motion.ul className="mt-6 space-y-3 text-white/90" {...fade(0.1)}>
        <li>• <span className="font-semibold text-[var(--brand-yellow)]">Familias y parejas</span> que quieren primera vivienda, segunda residencia o casa en terreno familiar.</li>
        <li>• <span className="font-semibold text-[var(--brand-yellow)]">Propietarios de terreno</span> (rústico o urbanizable) que quieren saber qué es viable en su municipio (permisos, acometidas, anclajes).</li>
        <li>• <span className="font-semibold text-[var(--brand-yellow)]">Inversores</span> que buscan rentabilidad (alquiler vacacional/temporal, glamping).</li>
        <li>• <span className="font-semibold text-[var(--brand-yellow)]">Campings y resorts</span> que quieren renovar flota o ampliar con mobilhomes eficientes.</li>
        <li>• <span className="font-semibold text-[var(--brand-yellow)]">Agencias y promotores</span> que quieren añadir producto rápido de instalar a su catálogo.</li>
      </motion.ul>

      <motion.p className="mt-4 text-white/90" {...fade(0.15)}>
        En la feria podrás <span className="font-semibold text-[var(--brand-yellow)]">entrar, tocar y comparar modelos</span>, resolver dudas de <span className="font-semibold">transporte</span>, <span className="font-semibold">instalación</span>, <span className="font-semibold">normativa en Catalunya</span> y ver opciones de <span className="font-semibold">financiación</span> y <span className="font-semibold">entrega llave en mano</span>.
      </motion.p>

      {/* ¿QUIÉN debería asistir…? */}
      <motion.h3 className="mt-10 text-2xl md:text-3xl font-extrabold text-white text-center" {...fade(0.2)}>
        ¿<span className="text-[var(--brand-yellow)]">QUIÉN</span> debería asistir?
      </motion.h3>

      <motion.ul className="mt-6 space-y-3 text-white/90" {...fade(0.25)}>
        <li>• Quien está <span className="font-semibold text-[var(--brand-yellow)]">atascado con el alquiler</span> o la compra y quiere una alternativa inmediata.</li>
        <li>• Quien lleva meses viendo anuncios y <span className="font-semibold text-[var(--brand-yellow)]">no encuentra nada que cuadre de precio</span>.</li>
        <li>• Quien tiene o valora un terreno y necesita <span className="font-semibold">claridad sobre licencias y viabilidad</span>.</li>
        <li>• Quien busca invertir con <span className="font-semibold">números claros</span> (coste total, tiempos, ROI).</li>
        <li>• Quien dirige un <span className="font-semibold">camping/glamping</span> y necesita soluciones modulares que se montan en días.</li>
      </motion.ul>

      {/* Tip box */}
      <motion.div
        {...fade(0.3)}
        className="mt-8 rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-4 text-white/90"
      >
        <p>
          <span className="font-bold text-[var(--brand-green)]">Tip:</span> trae el <span className="font-semibold">plano de tu parcela</span> (o dirección) y tu <span className="font-semibold">presupuesto estimado</span>. 
          Te hacemos una ruta guiada por los modelos que encajan y te damos un <span className="font-semibold">pre-proyecto</span> con <span className="font-semibold">transporte</span> e <span className="font-semibold">instalación</span> estimados.
        </p>
      </motion.div>
    </section>
  );
}
