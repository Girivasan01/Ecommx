import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webaac | Luxury Technology Commerce",
  description:
    "A premium ecommerce experience for Webaac, showcasing elegant connected technology, luxury accessories, and future-ready devices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
