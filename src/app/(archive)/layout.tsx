import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jishnu Mukherjee, portfolio",
  description:
    "Portfolio of Jishnu Mukherjee, a first-year Enterprise AI student at NJIT looking for an AI automation internship.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
