import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { OpeningReveal } from "@/components/OpeningReveal";
import { LocaleProvider } from "@/components/LocaleProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Coffee District — Amsterdam Specialty Coffee",
  description:
    "Amsterdam specialty coffee since 2017. Five Ways Coffee Roasters, guest roasters, pastries and brewing equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${cormorant.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <OpeningReveal>
          <LocaleProvider>{children}</LocaleProvider>
        </OpeningReveal>
      </body>
    </html>
  );
}
