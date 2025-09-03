"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur bg-white/80 border-b shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        {/* Logo */}
<Link href="/" className="flex items-center gap-2">
<Image
  src="/logo.png"
  alt="Casa Móvil Sur"
  width={280}   // tamaño base de la imagen
  height={80}
  className="h-10 w-auto" // 👈 esto fuerza a mostrarlo a 40px de alto
  priority
/>
</Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#feria" className="navlink text-[var(--text)]">Feria</a>
          <a href="#benefits" className="navlink text-[var(--text)]">Ventajas</a>
          <a href="#faq" className="navlink text-[var(--text)]">FAQ</a>
          <a
            href="https://wa.me/34XXXXXXXXX"
            className="px-4 py-2 rounded-xl text-white transition"
            style={{ background: "var(--accent)" }}
          >
            Reserva cita
          </a>
        </div>

        {/* Mobile toggler */}
        <button
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border"
          onClick={() => setOpen((s) => !s)}
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3">
            <a href="#feria" onClick={() => setOpen(false)}>Feria</a>
            <a href="#benefits" onClick={() => setOpen(false)}>Ventajas</a>
            <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
            <a
              href="https://wa.me/34XXXXXXXXX"
              className="mt-1 px-4 py-2 rounded-xl bg-green-600 text-white text-center"
              onClick={() => setOpen(false)}
            >
              Reserva cita
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

