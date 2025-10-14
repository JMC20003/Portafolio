"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="
        py-24 px-6 flex justify-center items-center 
        bg-background text-foreground 
        transition-colors duration-500
      "
    >
      <div className="max-w-6xl flex flex-col md:flex-row items-center gap-16">
        {/* Imagen de perfil */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.4 }}
          className="flex-shrink-0"
        >
          <div
            className="
              relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden 
              shadow-xl ring-4 ring-indigo-500/60 dark:ring-indigo-400/70
              hover:scale-105 transition-transform duration-500
            "
          >
            <img
              src="/perfil-josue.jpg"
              alt="Josue Moreira"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Texto "Sobre mí" */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.4 }}
          className="text-center md:text-left max-w-2xl"
        >
          <h2
            className="
              text-3xl md:text-4xl font-bold mb-6 
              text-indigo-600 dark:text-indigo-400
            "
          >
            Sobre mí
          </h2>

          <p
            className="
            text-lg leading-relaxed 
            mb-4 text-foreground transition-colors duration-500"
          >
            ¡Hola! Soy{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Josue Moreira
            </span>
            , un desarrollador web fullstack apasionado por construir ideas que
            cobren vida a través del código. Me encanta transformar problemas
            reales en soluciones digitales funcionales y atractivas.
          </p>

          <p
            className="
            text-lg leading-relaxed 
            text-foreground transition-colors duration-500"
          >
            A lo largo de mi experiencia he trabajado con tecnologías como{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Angular, React, Spring Boot y Laravel
            </span>
            , y he desplegado proyectos en la nube utilizando{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Docker
            </span>{" "}
            y{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              AWS EC2
            </span>
            . Disfruto colaborar en equipos donde la comunicación, la eficiencia
            y el aprendizaje constante son parte del día a día.
          </p>

          {/* Botón animado */}
          <div className="mt-8 flex justify-center md:justify-start">
            <motion.a
              href="/cv-josue-moreira.pdf"
              download
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(99,102,241,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 0 0 rgba(99,102,241,0)",
                  "0 0 20px rgba(99,102,241,0.4)",
                  "0 0 0 rgba(99,102,241,0)",
                ],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 2.5,
              }}
              className="
                inline-block px-6 py-3 
                bg-indigo-600 hover:bg-indigo-500 
                text-white font-medium rounded-xl shadow-lg 
                transition-all duration-300
              "
            >
              Descargar CV
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
