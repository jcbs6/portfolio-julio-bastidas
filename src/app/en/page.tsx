import type { Metadata } from "next";
import { Home } from "@/components/home";

export const metadata: Metadata = {
  title: "Julio Bastidas | Computer Engineer",
  description: "Portfolio of Julio Bastidas, Computer Engineer: software projects, experience and technologies.",
  openGraph: { title: "Julio Bastidas | Computer Engineer", description: "Portfolio of Julio Bastidas, Computer Engineer: software projects, experience and technologies.", type: "website", locale: "en_US" },
  alternates: { canonical: "/en", languages: { es: "/", en: "/en" } },
};

export default function Page() {
  return <Home lang="en" />;
}
