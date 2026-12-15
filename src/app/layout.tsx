import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Suspense } from "react";
import MobileTabBar from "../components/MobileTabBar";
import PageTransition from "../components/PageTransition";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { I18nProvider } from "../lib/i18n";
import { themeInitScript } from "../lib/theme";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALAMA BALONDONA SHALOM | Ingénieur logiciel",
  description:
    "Portfolio d'ALAMA BALONDONA SHALOM, ingénieur de travaux informatiques en génie logiciel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <I18nProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <MobileTabBar />
          <Suspense fallback={null}>
            <PageTransition />
          </Suspense>
        </I18nProvider>
      </body>
    </html>
  );
}
