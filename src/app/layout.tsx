import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Josue Moreira | Portafolio",
  description: "Desarrollador Full Stack Junior | Portafolio de proyectos y habilidades",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body  
      >
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen px-6 md:px-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

