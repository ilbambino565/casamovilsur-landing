// my-app/components/Hero.tsx
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-center">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        Vivienda modular y mobilhomes sin líos
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Entrega rápida, financiación y asesoramiento en Málaga, Madrid y Barcelona.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <a
          href="https://wa.me/34XXXXXXXXX"
          className="px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition"
        >
          Pide tu presupuesto
        </a>
        <a
          href="#faq"
          className="px-6 py-3 rounded-xl border hover:bg-gray-100 transition"
        >
          Ver preguntas frecuentes
        </a>
      </div>
    </section>
  );
}
