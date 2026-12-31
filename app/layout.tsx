import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "@/components/layout/Navbar";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Glodi Mietete | Développeur IAM et cybersécurité",
  description:
    "Je construis les règles qui ouvrent ou ferment l'accès aux données.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body className="font-sans text-nuit">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
