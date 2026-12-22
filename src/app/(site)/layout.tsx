import type { Metadata } from "next";
import { Big_Shoulders, Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: `${profile.name} — Signal from noise`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.headline,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-motion="on"
      className={`${geistSans.variable} ${geistMono.variable} ${bigShoulders.variable} antialiased`}
    >
      <body className="grain min-h-screen font-sans">
        <MotionProvider>
          <a
            href="#main"
            className="label fixed top-3 left-3 z-[80] -translate-y-20 rounded-full bg-ink px-4 py-2 text-midnight focus:translate-y-0"
          >
            Skip to content
          </a>
          <SceneBackdrop />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
