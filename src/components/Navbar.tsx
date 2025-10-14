"use client";
import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeTogle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Sobre Mi", href: "#about" },
    { name: "Proyectos", href: "#projects" },
    { name: "Experiencia", href: "#experience" },
    { name: "Conocimientos", href: "#skills" },
    { name: "Contáctame", href: "#contact" },
  ];

  return (
    <>
      {/* Navbar fija y visible siempre */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[var(--background)]/80 dark:bg-[var(--background)]/80 text-[var(--foreground)] shadow-md border-b border-gray-300 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-indigo-600 dark:text-indigo-400 transition-colors"
          >
            Portafolio
          </Link>

          {/* Links desktop */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Menú móvil */}
          <button
            className="md:hidden text-2xl hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Menú móvil desplegable */}
        {menuOpen && (
          <div className="md:hidden bg-[var(--background)] text-[var(--foreground)] flex flex-col items-center space-y-4 py-4 transition-colors duration-300 border-t border-gray-200 dark:border-gray-800">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
          </div>
        )}
      </nav>

      {/* Margen superior para que el contenido no quede tapado */}
      <div className="h-[72px]" />
    </>
  );
}
