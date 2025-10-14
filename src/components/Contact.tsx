"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { Mail, User, MessageSquare, Send, Phone } from "lucide-react";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    if (!form.current) return;

    try {
      await emailjs.sendForm(
        "service_cx8bprm",     // 👈 reemplaza con tu Service ID
        "template_c5qll7g",    // 👈 reemplaza con tu Template ID
        form.current,
        "D6PtS7S7LjAdt3GwU"      // 👈 reemplaza con tu Public Key
      );
      setStatus("success");
      form.current.reset();
    } catch (error) {
      console.error("Error al enviar el correo:", error);
      setStatus("error");
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 4000); // Oculta mensaje después de 4s
    }
  };

  return (
    <section
      id="contact"
      className="
        py-24 px-6 flex justify-center items-center 
        bg-background text-foreground 
        transition-colors duration-500
      "
    >
      <div className="max-w-4xl w-full flex flex-col md:flex-row gap-16 items-center">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
          className="text-center md:text-left flex-1"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">
            Contáctame
          </h2>

          <p className="text-lg leading-relaxed mb-4">
            Si tienes un proyecto, una idea o simplemente quieres saludar, ¡no dudes en escribirme!
          </p>
        </motion.div>

        {/* Formulario */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
          className="
            flex-1 space-y-5 w-full 
            bg-white/5 backdrop-blur-md
            p-6 md:p-8 rounded-2xl shadow-lg
          "
        >
          <div className="flex items-center gap-3">
            <User className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              required
              className="w-full p-3 rounded-xl border border-foreground/20 bg-background text-foreground focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
            <input
              type="email"
              name="correo"
              placeholder="Correo"
              required
              className="w-full p-3 rounded-xl border border-foreground/20 bg-background text-foreground focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <Phone className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
            <input
              type="text"
              name="whatsapp"
              placeholder="WhatsApp"
              className="w-full p-3 rounded-xl border border-foreground/20 bg-background text-foreground focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="flex items-start gap-3">
            <MessageSquare className="text-indigo-600 dark:text-indigo-400 w-5 h-5 mt-3" />
            <textarea
              name="mensaje"
              placeholder="Mensaje"
              rows={4}
              required
              className="w-full p-3 rounded-xl border border-foreground/20 bg-background text-foreground focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={sending}
            className="
              w-full md:w-auto px-8 py-3 
              bg-indigo-600 hover:bg-indigo-500 
              text-white font-semibold rounded-xl shadow-md 
              transition-all duration-300
            "
          >
            {sending ? "Enviando..." : "Enviar"}
          </motion.button>

          {/* Mensajes de estado */}
          {status === "success" && (
            <p className="text-green-500 text-center mt-2">
              ✅ ¡Mensaje enviado con éxito!
            </p>
          )}
          {status === "error" && (
            <p className="text-red-500 text-center mt-2">
              ❌ Ocurrió un error al enviar. Intenta nuevamente.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
