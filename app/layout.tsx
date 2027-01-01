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
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-6 focus:py-3 focus:font-bold"
        >
          Aller au contenu
        </a>
        <Navbar />
        <div id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </div>
      </body>
    </html>
  );
}
