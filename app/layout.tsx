import { Inter } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aprenda a Programar | HTML & CSS",
  description:
    "Plataforma completa para aprender HTML e CSS do zero. Conteúdo didático, exemplos práticos e acompanhamento de progresso.",
  keywords: [
    "HTML",
    "CSS",
    "Programação",
    "Web Development",
    "Frontend",
    "Aprender a Programar",
  ],
  authors: [{ name: "Seu Nome" }],
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
