import type { Metadata } from "next";
import React from "react";
// import { ClerkProvider } from "@clerk/nextjs"; <--- Comentado
import "./globals.css";

export const metadata: Metadata = {
  title: "Neurolearning",
  description: "Neuroaprendizaje de los verbos irregulares",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <ClerkProvider>  <--- Comentado
      <html lang="es">
        <body>{children}</body>
      </html>
    // </ClerkProvider> <--- Comentado
  );
}