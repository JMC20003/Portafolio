import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--background)] text-[var(--foreground)] border-t border-gray-300 dark:border-gray-800 py-10 transition-all">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Sección Izquierda - Marca */}
        <div className="flex flex-col items-start space-y-2">
          <h2 className="text-xl font-bold text-indigo-400">
            Josue Moreira Campos
          </h2>
          <p className="text-sm  leading-relaxed">
            Desarrollador Web Fullstack Junior <br />
            Creando soluciones modernas y minimalistas.
          </p>
        </div>

        {/* Sección Centro - Navegación */}
        <div className="flex flex-col items-start md:items-center space-y-2">
          <h3 className="text-lg font-semibold">Navegación</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-indigo-500 transition">
                Inicio
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-indigo-500 transition">
                Sobre mí
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-indigo-500 transition">
                Proyectos
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="hover:text-indigo-500 transition"
              >
                Experiencia
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-indigo-500 transition">
                Conocimientos
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-500 transition">
                Contacto
              </a>
            </li>
          </ul>
        </div>

        {/* Sección Derecha - Contacto */}
        <div className="flex flex-col items-start md:items-end space-y-2">
          <h3 className="text-lg font-semibold">Conéctate</h3>
          <div className="flex space-x-4">
            <a
              href="mailto:u202123541@gmail.com?subject=Contacto%20desde%20tu%20portafolio&body=Hola%20Josue,%20quiero%20saber%20más%20sobre%20tu%20trabajo."
              className="hover:text-indigo-500 transition"
            >
              <FaEnvelope size={20} />
            </a>

            <a
              href="https://github.com/JMC20003"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/josue-benjamin-moreira-campos"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://wa.me/51960506672?text=Hola%20Josue,%20quiero%20contactarte"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition"
            >
              <FaWhatsapp size={20} />
            </a>
          </div>
          <p className="text-sm opacity-70">📍 Lima, Perú</p>
        </div>
      </div>

      {/* Línea divisoria y copyright */}
      <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-4 text-center text-sm opacity-70">
        © {new Date().getFullYear()} Josue Moreira Campos. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
