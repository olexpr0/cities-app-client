import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cities App",
  description: "Przeglądaj i wyszukuj miasta warte odwiedzenia",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
