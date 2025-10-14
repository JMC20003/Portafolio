"use client";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        flex flex-col items-center justify-center text-center 
        py-24 px-6 min-h-[90vh]
        bg-gradient-to-b from-background to-foreground/5
        text-foreground transition-colors duration-500
      "
    >
      {/* Título */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="
          text-4xl md:text-6xl font-extrabold mb-4 
          transition-colors duration-500
        "
      >
        ¡Hola! Soy{" "}
        <span className="font-extrabold text-indigo-600 dark:text-indigo-400">
          Josue Moreira
        </span>
      </motion.h1>

      {/* Descripción */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
        className="
          text-lg md:text-xl max-w-2xl mb-8 
          text-foreground transition-colors duration-500
        "
      >
        Ingeniero de Sistemas de Información especializado en desarrollo web
        full stack. Apasionado por crear soluciones escalables con tecnologías
        modernas como{" "}
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
          Angular
        </span>
        ,{" "}
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
          React
        </span>
        ,{" "}
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
          Spring Boot
        </span>
        ,{" "}
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
          Laravel
        </span>{" "}
        y{" "}
        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
          Docker
        </span>
        .
      </motion.p>

      {/* Íconos */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
        className="flex space-x-6 "
      >
        {[
          { href: "https://github.com/JMC20003", Icon: FaGithub },
          {
            href: "https://www.linkedin.com/in/josue-benjamin-moreira-campos",
            Icon: FaLinkedin,
          },
          { href: "mailto:u202123541@gmail.com?subject=Contacto%20desde%20tu%20portafolio&body=Hola%20Josue,%20quiero%20saber%20más%20sobre%20tu%20trabajo.", Icon: FaEnvelope },
          { href: "https://wa.me/51960506672?text=Hola%20Josue,%20quiero%20contactarte", Icon: FaWhatsapp },
        ].map(({ href, Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-gray-700 dark:text-gray-500 
              hover:text-indigo-600 dark:hover:text-indigo-400 
              transition-colors duration-300
            "
          >
            <Icon size={28} />
          </a>
        ))}
      </motion.div>
    </section>
  );
}
