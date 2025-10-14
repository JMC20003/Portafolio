"use client";

import React from "react";
import { FaReact, FaAngular, FaJava, FaGithub, FaGitAlt } from "react-icons/fa";
import { SiTypescript, SiSpringboot, SiPostgresql, SiPostman, SiMysql } from "react-icons/si";

const tecnologias = [
  { id: 1, nombre: "React", icon: <FaReact className="text-indigo-600 dark:text-indigo-400 text-6xl" /> },
  { id: 2, nombre: "Angular", icon: <FaAngular className="text-red-600 dark:text-red-500 text-6xl" /> },
  { id: 3, nombre: "Java", icon: <FaJava className="text-orange-500 dark:text-orange-400 text-6xl" /> },
  { id: 4, nombre: "TypeScript", icon: <SiTypescript className="text-indigo-600 dark:text-indigo-400 text-6xl" /> },
  { id: 5, nombre: "Spring Boot", icon: <SiSpringboot className="text-green-600 dark:text-green-400 text-6xl" /> },
  { id: 6, nombre: "PostgreSQL", icon: <SiPostgresql className="text-sky-600 dark:text-sky-400 text-6xl" /> },
  { id: 7, nombre: "GitHub", icon: <FaGithub className="text-foreground text-6xl" /> },
  { id: 8, nombre: "Git", icon: <FaGitAlt className="text-orange-600 dark:text-orange-500 text-6xl" /> },
  { id: 9, nombre: "Postman", icon: <SiPostman className="text-orange-500 dark:text-orange-400 text-6xl" /> },
  { id: 10, nombre: "MySQL", icon: <SiMysql className="text-blue-400 dark:text-blue-300 text-6xl" /> },
];

export default function Conocimientos() {
  const tecnologiasLoop = [...tecnologias, ...tecnologias];

  return (
    <section
    id="skills" 
    className="py-12 bg-background text-foreground transition-colors duration-500">
      <h2 className="text-3xl font-bold text-center mb-8 text-indigo-600 dark:text-indigo-400 transition-colors duration-500">
        Mis Conocimientos
      </h2>

      <div className="overflow-hidden">
        <div className="flex gap-8 animate-marquee">
          {tecnologiasLoop.map((tec) => (
            <div
              key={tec.id}
              className="min-w-[150px] flex flex-col items-center justify-center 
                bg-background-light dark:bg-background-dark 
                rounded-xl shadow-md border border-foreground/20 dark:border-foreground/30
                py-6 hover:shadow-lg transition-all duration-300"
            >
              {tec.icon}
              <p className="mt-3 font-semibold text-foreground transition-colors duration-500">
                {tec.nombre}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
