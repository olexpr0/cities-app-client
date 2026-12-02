import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import "./globals.css";
import "./cities.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Cities App",
  description: "Przeglądaj i wyszukuj miasta warte odwiedzenia",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={archivo.className}>
      <body>
        <header className="site-header">
          <Link href="/" className="logo">
            Cities App
          </Link>
          <Navigation />
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Cities App &copy; 2026</p>
        </footer>
      </body>
    </html>
  );
}
