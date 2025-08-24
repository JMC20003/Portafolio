import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mi Web Minimalista",
  description: "Sitio web moderno con Next.js y TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-800 dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <Navbar />
        <main className="min-h-screen px-6 md:px-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
