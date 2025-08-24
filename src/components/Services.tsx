"use client";

import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const proyectos = [
  { id: 1, titulo: "Proyecto 1", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAlICAn9s_jl-oUiJn59FN-XJUQ9ryAOBTw&s" },
  { id: 2, titulo: "Proyecto 2", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAlICAn9s_jl-oUiJn59FN-XJUQ9ryAOBTw&s" },
  { id: 3, titulo: "Proyecto 3", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAlICAn9s_jl-oUiJn59FN-XJUQ9ryAOBTw&s" },
  { id: 4, titulo: "Proyecto 4", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAlICAn9s_jl-oUiJn59FN-XJUQ9ryAOBTw&s" },
  { id: 5, titulo: "Proyecto 5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwAlICAn9s_jl-oUiJn59FN-XJUQ9ryAOBTw&s" },
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsPerView = 3; // 👈 proyectos visibles en desktop
  const maxIndex = Math.max(0, proyectos.length - itemsPerView); // 👈 límite para que no corte el último

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="py-12 bg-amber-100 relative">
      <h2 className="text-3xl font-bold text-center mb-8">Mis Proyectos</h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Carrusel */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 gap-6"
            style={{ transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)` }}
          >
            {proyectos.map((proyecto) => (
              <div
                key={proyecto.id}
                className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={proyecto.img}
                  alt={proyecto.titulo}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold">{proyecto.titulo}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón Izquierda */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-gray-100 transition"
        >
          <FaChevronLeft className="text-gray-700" />
        </button>

        {/* Botón Derecha */}
        <button
          onClick={handleNext}
          className="absolute top-1/2 -right-6 transform -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-gray-100 transition"
        >
          <FaChevronRight className="text-gray-700" />
        </button>
      </div>
    </section>
  );
}
