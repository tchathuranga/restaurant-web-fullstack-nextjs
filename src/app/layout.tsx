import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import "./interactions.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { BackToTop, MotionProvider, ScrollProgress } from "@/components/common/PageEffects";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sri Vihar | Authentic Indian Vegetarian Cuisine",
  description:
    "Traditional Indian vegetarian dining in Sri Lanka — South Indian, North Indian, sweets, and catering from Sri Vihar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <div className="sv-toran" aria-hidden="true" />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
