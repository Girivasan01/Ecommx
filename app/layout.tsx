import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velora Atelier | Luxury Fashion Commerce",
  description:
    "An editorial luxury fashion ecommerce experience for Velora Atelier, featuring modern tailoring, seasonal collections, and refined essentials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
