import { Bebas_Neue, Archivo_Black, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  weight: "400",
  variable: "--font-archivo-black",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Track & Gear Custom | Custom Fixed Gear Bicycle Workshop",
  description: "Rakit sepeda fixed-gear impianmu. Cepat, presisi, tanpa kompromi. Konsultasi build custom, upgrade part, dan maintenance sepeda track/street.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${archivoBlack.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] text-zinc-100 font-sans selection:bg-[#ccff00] selection:text-black">
        {children}
      </body>
    </html>
  );
}

