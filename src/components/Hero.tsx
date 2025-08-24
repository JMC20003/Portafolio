export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center py-20 px-6 md:px-20 bg-amber-100">
      {/* Imagen a la izquierda */}
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyZmlsfGVufDB8fDB8fHww"
          alt="Foto de perfil"
          className="w-64 h-64 object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Texto a la derecha */}
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Bienvenido a mi portafolio
        </h2>
        <p className="text-lg mb-8 text-gray-600">
          Soy una persona apasionada por el desarrollo web y la innovación.
        </p>

        {/* Botones alineados horizontalmente */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition hover:cursor">
            Descargar CV
          </button>
          <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition">
            Ver skills
          </button>
        </div>
      </div>
    </section>
  );
}
