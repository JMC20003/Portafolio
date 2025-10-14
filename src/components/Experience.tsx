"use client";

import { motion } from "framer-motion";

const experiencias = [
  {
    id: 1,
    empresa: "Neohouseled",
    fecha: "Ago 2025 - Actualidad",
    puesto: "Desarrollador Web FullStack Jr.",
    actividades: [
      "Colaboro en el desarrollo y mejora continua de la plataforma web Contigo Voy",
      "Desarrollé un módulo de estadísticas en tiempo real",
      "Implementé un modulo de gestión de personal y asignación de roles",
    ],
  },
  {
    id: 2,
    empresa: "Freelance",
    fecha: "May 2025 - Ago 2025",
    puesto: "Desarrollador Web FullStack Jr.",
    actividades: [
      "Desarrollé un sistema integral de postventa para un restaurante",
      "Implementé comunicación en tiempo real mediante WebSockets",
      "Desplegué el servicio en la nube de AWS con Docker",
    ],
  },
  {
    id: 3,
    empresa: "Proyectos Personales",
    fecha: "Ene 2025 - May 2025",
    puesto: "Desarrollador Web FullStack Jr.",
    actividades: [
      "Creación de sistemas de tienda de camisetas con Spring Boot y Angular",
      "Implementé una pagina para administacion y una landin page para mostrar los productos",
      "Desplegué el servicio en la nube de AWS con Docker",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        py-24 px-6 
        bg-background text-foreground 
        transition-colors duration-500
      "
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.4 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-indigo-600 dark:text-indigo-400"
        >
          Experiencia Profesional
        </motion.h2>

        <div className="relative">
          {/* Línea central */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-indigo-500/30 dark:bg-indigo-400/30"></div>

          <div className="space-y-16">
            {experiencias.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.4 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Punto central */}
                <div
                  className="
                    absolute left-1/2 transform -translate-x-1/2 
                    w-6 h-6 rounded-full bg-indigo-600 dark:bg-indigo-400                     
                  "
                ></div>

                {/* Tarjeta */}
                <div
                  className={`
                    bg-foreground/5 backdrop-blur-sm
                    rounded-2xl shadow-lg p-6 md:w-[45%]
                    border border-indigo-500/20 
                    transition-all duration-300 hover:shadow-indigo-500/20
                    ${
                      index % 2 === 0
                        ? "md:ml-auto text-left"
                        : "md:mr-auto text-left"
                    }
                  `}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                      {exp.empresa}
                    </h3>
                    <span className="mt-2 sm:mt-0 text-sm bg-indigo-600/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full font-medium">
                      {exp.fecha}
                    </span>
                  </div>

                  <p className="mt-2 font-medium text-lg text-foreground">
                    {exp.puesto}
                  </p>

                  <ul className="mt-3 list-disc list-inside space-y-1 text-foreground-light dark:text-foreground-dark transition-colors duration-500">
                    {exp.actividades.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
