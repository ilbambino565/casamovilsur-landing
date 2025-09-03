export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-16">
      {/* CTA */}
      <div className="mx-auto max-w-5xl px-4 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">
          ¿Listo para visitar nuestra feria en Barcelona?
        </h2>
        <p className="mt-2 text-gray-400">
          Reserva tu cita o pide información sin compromiso.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <a
            href="https://wa.me/34XXXXXXXXX"
            className="px-6 py-3 rounded-xl bg-green-600 text-white hover:bg-green-500 transition"
          >
            Escríbenos por WhatsApp
          </a>
          <a
            href="tel:+349XXXXXXXX"
            className="px-6 py-3 rounded-xl border border-gray-700 hover:bg-gray-800 transition"
          >
            Llámanos
          </a>
        </div>
      </div>

      {/* Línea divisoria */}
      <div className="border-t border-gray-700" />

      {/* Info legal */}
      <div className="mx-auto max-w-5xl px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© {new Date().getFullYear()} Casa Móvil Sur. Todos los derechos reservados.</p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="/legal/aviso-legal" className="hover:underline">
            Aviso legal
          </a>
          <a href="/legal/politica-privacidad" className="hover:underline">
            Privacidad
          </a>
          <a href="/legal/politica-cookies" className="hover:underline">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
