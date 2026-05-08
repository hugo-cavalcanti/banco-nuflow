import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NuFlow - Banco Digital",
  description: "Simulação de banco digital para a disciplina de Estrutura de Dados",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body className={`${inter.className} bg-[#06010f] text-white flex`}>
        {/* Menu Lateral Fixo */}
        <Sidebar />

        {/* Área de Conteúdo Principal */}
        <main className="flex-1 ml-64 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}