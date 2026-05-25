import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saúde Digital - Cadastro de Saúde",
  description: "Sistema de cadastro e gerenciamento de informações de saúde",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="bg-[var(--background)]">
      <body className="antialiased">{children}</body>
    </html>
  );
}
