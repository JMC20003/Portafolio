"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Sobre Mi", href: "/about" },
    { name: "Proyectos", href: "/services" },
    { name: "Conocimientos", href: "/conocimientos" },
    { name: "Experiencia", href: "/experience" },
    { name: "Contactame", href: "/contact" },
  ];

  return (
    <nav className="bg-black text-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-xl font-bold">
          Portafolio
        </Link>
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-blue-500 transition">
              {link.name}
            </Link>
          ))}
        </div>
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-black dark:bg-gray-900 flex flex-col items-center space-y-4 py-4">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-blue-500 transition">
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
