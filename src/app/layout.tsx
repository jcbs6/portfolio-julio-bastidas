import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-julio-bastidas.vercel.app"),
  title: "Julio Bastidas | Ingeniero Informático",
  description:
    "Portfolio de Julio Bastidas, Ingeniero Informático: proyectos de software, experiencia y tecnologías.",
  openGraph: { title: "Julio Bastidas | Ingeniero Informático", description: "Portfolio de Julio Bastidas, Ingeniero Informático: proyectos de software, experiencia y tecnologías.", type: "website", locale: "es_ES" },
  twitter: { card: "summary_large_image" },
};

const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
