import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAISON — Contemporary Fashion",
  description:
    "Discover timeless fashion, contemporary essentials, and curated collections.",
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
