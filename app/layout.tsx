import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "@/components/layout/Navbar";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://glodimietete.com"),
  alternates: { canonical: "./" },
  title: {
    default: "Glodi Mietete | Développeur IAM et cybersécurité",
    template: "%s | Glodi Mietete",
  },
  description:
    "Développeur spécialisé en IAM et cybersécurité. Je construis les règles qui ouvrent ou ferment l'accès aux données.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Glodi Mietete",
  },
  twitter: { card: "summary_large_image" },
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
