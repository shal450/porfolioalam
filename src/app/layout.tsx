import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MobileTabBar from "../components/MobileTabBar";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALAMA BALLONDONA SHALOM | Ingénieur logiciel",
  description:
    "Portfolio d'ALAMA BALLONDONA SHALOM, ingénieur de travaux informatiques en génie logiciel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileTabBar />
      </body>
    </html>
  );
}
