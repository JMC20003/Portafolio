"use client";

const experiencias = [
  {
    id: 1,
    empresa: "Neohouseled",
    fecha: "Ago 2025 - Actualidad",
    puesto: "Desarrollador Web Jr.",
    actividades: [
      "Mejora continua de la página 'Contigo Voy'",
      "Implementación de nuevas funcionalidades",
      "Optimización de la experiencia de usuario",
    ],
  },
  {
    id: 2,
    empresa: "Freelance",
    fecha: "2024 - 2025",
    puesto: "Fullstack Developer",
    actividades: [
      "Desarrollo de landing pages modernas",
      "Integración de APIs en proyectos web",
      "Despliegue de aplicaciones en la nube",
    ],
  },
  {
    id: 3,
    empresa: "Freelance",
    fecha: "2024 - 2025",
    puesto: "Fullstack Developer",
    actividades: [
      "Desarrollo de landing pages modernas",
      "Integración de APIs en proyectos web",
      "Despliegue de aplicaciones en la nube",
    ],
  },
  // Agrega más experiencias aquí
];

export default function Experience() {
  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center mb-10">
        Mis Experiencias Profesionales
      </h1>

      {/* Contenedor scrolleable con scroll oculto */}
      <div className="relative h-96 overflow-y-auto pr-4 scrollbar-hide">
        {/* Línea central */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>

        <div className="space-y-10">
          {experiencias.map((exp, i) => (
            <div key={exp.id} className="relative flex items-center w-full">
              {/* Punto en la línea */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow"></div>

              {/* Caja de contenido */}
              <div
                className={`w-1/2 p-4 bg-white shadow-md rounded-lg ${
                  i % 2 === 0 ? "ml-auto text-left" : "mr-auto text-right"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{exp.empresa}</h3>
                  <span className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">
                    {exp.fecha}
                  </span>
                </div>
                <p className="mt-2 font-medium">{exp.puesto}</p>
                <ul className="mt-2 list-disc list-inside text-sm text-gray-600">
                  {exp.actividades.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
