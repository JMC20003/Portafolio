"use client";

import React from "react";
import { FaReact, FaAngular, FaJava, FaGithub, FaGitAlt } from "react-icons/fa";
import { SiTypescript, SiSpringboot, SiPostgresql, SiPostman, SiMysql } from "react-icons/si";

const tecnologias = [
  { id: 1, nombre: "React", icon: <FaReact className="text-blue-500 text-6xl" /> },
  { id: 2, nombre: "Angular", icon: <FaAngular className="text-red-600 text-6xl" /> },
  { id: 3, nombre: "Java", icon: <FaJava className="text-orange-500 text-6xl" /> },
  { id: 4, nombre: "TypeScript", icon: <SiTypescript className="text-blue-600 text-6xl" /> },
  { id: 5, nombre: "Spring Boot", icon: <SiSpringboot className="text-green-600 text-6xl" /> },
  { id: 6, nombre: "PostgreSQL", icon: <SiPostgresql className="text-sky-600 text-6xl" /> },
  { id: 7, nombre: "GitHub", icon: <FaGithub className="text-gray-800 text-6xl" /> },
  { id: 8, nombre: "Git", icon: <FaGitAlt className="text-orange-600 text-6xl" /> },
  { id: 9, nombre: "Postman", icon: <SiPostman className="text-orange-500 text-6xl" /> },
  { id: 10, nombre: "MySQL", icon: <SiMysql className="text-blue-400 text-6xl" /> },
];

export default function Conocimientos() {
  // duplicamos las tecnologías para el loop infinito
  const tecnologiasLoop = [...tecnologias, ...tecnologias];

  return (
    <section className="py-12 bg-amber-100">
      <h2 className="text-3xl font-bold text-center mb-8">Mis Conocimientos</h2>

      <div className="overflow-hidden">
        <div className="flex gap-12 animate-marquee">
          {tecnologiasLoop.map((tec, i) => (
            <div
              key={i}
              className="min-w-[150px] flex flex-col items-center justify-center bg-white rounded-xl shadow-md py-6 hover:shadow-lg transition"
            >
              {tec.icon}
              <p className="mt-3 font-semibold text-gray-700">{tec.nombre}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
