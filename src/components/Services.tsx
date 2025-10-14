"use client";

import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

const proyectos = [
  {
    id: 1,
    titulo: "Sistema del Centro Psicologico Contigo Voy",
    img: "/contigovoy.png",
    descripcion:
      "Este proyecto se basa en la gestión completa de un centro psicológico",
    link: "https://centropsicologicocontigovoy.com",
  },
  {
    id: 2,
    titulo: "E-commerce de Ropa",
    img: "/tiendaropa.png",
    descripcion: "Plataforma de comercio electrónico para venta de ropa",
    link: "https://tiendarjsc.site/inicio",
  },
  {
    id: 3,
    titulo: "Dashboard Administrativo",
    img: "/paneladministrativo.png",
    descripcion:
      "Panel administrativo interactivo para el monitoreo de inventarios y ventas",
    link: "https://backoffice.tiendarjsc.site/productos",
  },
  // ...otros proyectos
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;
  const maxIndex = proyectos.length - itemsPerView;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="projects"
      className="
        py-20 px-6 relative 
        bg-gradient-to-b from-background to-foreground/5 
        text-foreground transition-colors duration-500
      "
    >
      <h2
        className="
          text-3xl font-bold text-center mb-12
          text-indigo-600 dark:text-indigo-400
          transition-colors duration-500
        "
      >
        Mis Proyectos
      </h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Carrusel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex transition-transform duration-500 gap-8"
            style={{
              transform: `translateX(calc(-${
                currentIndex * (100 / itemsPerView)
              }% - ${currentIndex * 2}rem))`,
            }}
          >
            {proyectos.map((proyecto, index) => (
              <a
                key={proyecto.id}
                href={proyecto.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0"
              >
                <motion.div
                  initial={{ opacity: 0, y: -60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: false, amount: 0.4 }}
                  className="
        flex flex-col h-full
        rounded-2xl overflow-hidden shadow-md 
        border border-foreground/20 dark:border-foreground/30
        bg-background dark:bg-background-dark
        hover:border-indigo-600 dark:hover:border-indigo-400
        hover:shadow-lg transition-all duration-300
      "
                >
                  {/* Imagen */}
                  <div className="relative group">
                    <img
                      src={proyecto.img}
                      alt={proyecto.titulo}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  {/* Contenido */}
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 text-foreground transition-colors duration-500">
                      {proyecto.titulo}
                    </h3>
                    <p className="text-sm text-foreground/70 dark:text-foreground/50 transition-colors duration-500 mb-3">
                      {proyecto.descripcion}
                    </p>
                  </div>
                </motion.div>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Botón Izquierda */}
        <button
          onClick={handlePrev}
          className="
            absolute top-1/2 -left-6 transform -translate-y-1/2 
            bg-indigo-600 hover:bg-indigo-500 
            dark:bg-indigo-500 dark:hover:bg-indigo-400 
            p-3 rounded-full shadow-lg transition
          "
        >
          <FaChevronLeft className="text-white" />
        </button>

        {/* Botón Derecha */}
        <button
          onClick={handleNext}
          className="
            absolute top-1/2 -right-6 transform -translate-y-1/2 
            bg-indigo-600 hover:bg-indigo-500 
            dark:bg-indigo-500 dark:hover:bg-indigo-400 
            p-3 rounded-full shadow-lg transition
          "
        >
          <FaChevronRight className="text-white" />
        </button>
      </div>
    </section>
  );
}
