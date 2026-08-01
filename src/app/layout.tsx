import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Question for Mun 💖",
  description: "A little romantic surprise made with love.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}