export default function Benefits() {
  const items = [
    { t: "Instalación rápida", d: "Montaje ágil y sin obras largas." },
    { t: "Financiación flexible", d: "Opciones a medida según tu caso." },
    { t: "Llave en mano", d: "Nos encargamos de todo el proceso." },
    { t: "Eficiencia energética", d: "Ahorro en consumo y mejor confort." },
    { t: "Garantías reales", d: "Cobertura en estructura y equipos." },
    { t: "Asesoramiento legal", d: "Licencias y trámites sin dolores de cabeza." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center">Por qué elegirnos</h2>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it) => (
          <div key={it.t} className="rounded-2xl border p-5">
            <h3 className="text-xl font-semibold">{it.t}</h3>
            <p className="mt-2 text-gray-600">{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
