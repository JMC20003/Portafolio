export default function Contact() {
  return (
    <section className="max-w-xl mx-auto py-12 text-center">
      <h1 className="text-3xl font-bold mb-4">Contactame</h1>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Nombre"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
        <input
          type="email"
          placeholder="Correo"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
        <input
          type="text"
          placeholder="WhatsApp"
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
        <textarea
          placeholder="Mensaje"
          rows={4}
          className="w-full p-3 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
