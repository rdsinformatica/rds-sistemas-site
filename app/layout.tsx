import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RDS SISTEMAS - Automação Comercial e Software PDV",
  description: "Soluções completas em automação comercial, PDV, NFC-e/NFe/SAT e equipamentos para supermercados, farmácias, materiais de construção e muito mais. Atendimento em todo o Brasil.",
  keywords: "automação comercial, PDV, NFC-e, NFe, SAT, software, equipamentos, RDS Sistemas",
  authors: [{ name: "RDS SISTEMAS" }],
  creator: "RDS SISTEMAS",
  publisher: "RDS SISTEMAS",
  robots: "index, follow",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://rdssistemas.com.br",
    siteName: "RDS SISTEMAS",
    title: "RDS SISTEMAS - Automação Comercial e Software PDV",
    description: "Soluções completas em automação comercial, PDV, NFC-e/NFe/SAT e equipamentos para todo o Brasil.",
    images: [
      {
        url: "plublic/logo-rds.png",
        width: 200,
        height: 54,
        alt: "RDS SISTEMAS Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "RDS SISTEMAS - Automação Comercial",
    description: "Soluções em automação comercial, PDV e equipamentos para seu negócio",
    creator: "@rdssistemas",
  },
  alternates: {
    canonical: "https://rdssistemas.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100`}
      >
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
