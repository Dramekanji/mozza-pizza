import type { Metadata } from "next";
import { Inter, Bree_Serif } from "next/font/google";
import "./globals.css";
import { LocationProvider } from "@/lib/LocationContext";
import LocationModal from "@/components/LocationModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const headingFont = Bree_Serif({
  subsets: ["latin"],
  variable: "--font-baloo",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Mozza Pizza - La Meilleure Pizza à Gatineau",
  description: "Découvrez la meilleure pizza à Gatineau. Pizza fraîche, livraison rapide et service de qualité. Commandez maintenant!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${headingFont.variable}`}>
      <body className={inter.className}>
        <LocationProvider>
          {children}
          <LocationModal />
        </LocationProvider>
      </body>
    </html>
  );
}
