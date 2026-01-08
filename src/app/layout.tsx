import type { Metadata } from "next";
import { shipporiMincho, cormorantGaramond, zenKakuGothicNew } from "@/styles/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "和食屋 なごみ | 季節の移ろいと一期一会",
  description: "静謐な空間で楽しむ、旬の和食コース。四季折々の厳選食材と日本酒をご用意しております。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body
        className={cn(
          shipporiMincho.variable,
          cormorantGaramond.variable,
          zenKakuGothicNew.variable,
          "min-h-screen relative font-sans-jp"
        )}
      >
        <div className="washi-overlay fixed inset-0 pointer-events-none z-50 opacity-[0.04]" aria-hidden="true" />
        <Header />
        <main className="relative z-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
