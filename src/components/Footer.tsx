import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 dark:bg-gray-900 text-amber-50 dark:text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Sección Izquierda - Marca */}
        <div>
          <h2 className="text-xl font-bold text-white dark:text-white mb-2">
            Josue Moreira Campos
          </h2>
          <p className="text-sm text-amber-100 dark:text-gray-400">
            Desarrollador Web Fullstack 🚀 <br />
            Creando soluciones modernas y minimalistas.
          </p>
        </div>

        {/* Sección Centro - Navegación */}
        <div className="flex flex-col items-start md:items-center">
          <h3 className="text-lg font-semibold mb-3">Navegación</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-blue-500 transition">Inicio</a></li>
            <li><a href="#about" className="hover:text-blue-500 transition">Sobre mí</a></li>
            <li><a href="#projects" className="hover:text-blue-500 transition">Proyectos</a></li>
            <li><a href="#contact" className="hover:text-blue-500 transition">Contacto</a></li>
          </ul>
        </div>

        {/* Sección Derecha - Contacto */}
        <div className="flex flex-col items-start md:items-end">
          <h3 className="text-lg font-semibold mb-3">Conéctate</h3>
          <div className="flex space-x-4 mb-3">
            <a
              href="mailto:tuemail@example.com"
              className="hover:text-blue-500 transition"
            >
              <FaEnvelope size={20} />
            </a>
            <a
              href="https://github.com/tuusuario"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black dark:hover:text-white transition"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/tuusuario/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            📍 Lima, Perú
          </p>
        </div>
      </div>

      {/* Línea divisoria y copyright */}
      <div className="mt-8 border-t border-gray-300 dark:border-gray-700 pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Josue Moreira Campos. Todos los derechos reservados.
      </div>
    </footer>
  );
}
