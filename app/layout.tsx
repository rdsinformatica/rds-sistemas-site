import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // ... (mantém exatamente como já está)
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="business-profile-verification" content="0Ta5Ta-60yKWvP4LvVdRvuyXKia0IziEo_jJuPNjHrU" />
        <link rel="icon" href="/favicon.ico" />

        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PPP9H03P00"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PPP9H03P00');
          `}
        </Script>

        <Script id="ga4-events" strategy="afterInteractive">
          {`
            document.addEventListener('click', function (e) {
              var a = e.target.closest && e.target.closest('a[href]');
              if (!a || typeof gtag !== 'function') return;
              var href = a.href || '';
              var params = {
                page_location: window.location.href,
                link_url: href,
                link_text: (a.textContent || '').trim().slice(0, 100)
              };
              if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
                gtag('event', 'clique_whatsapp', params);
              } else if (href.indexOf('distant-desktop.exe') !== -1) {
                gtag('event', 'download_suporte_remoto', params);
              } else if (href.indexOf('RDS-Diagnostico.exe') !== -1) {
                gtag('event', 'download_rds_diagnostico', params);
              } else if (href.indexOf('Exemplo-Relatorio-RDS-Diagnostico.pdf') !== -1) {
                gtag('event', 'exemplo_relatorio_diagnostico', params);
              } else if (href.indexOf('salaosync') !== -1) {
                gtag('event', 'clique_salaosync', params);
              }
            });
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020617] text-gray-100`}
      >
        <div className="flex flex-col min-h-screen">
          <Header />
          {/* Espaço para compensar o header fixo */}
          <div className="h-20 md:h-24" aria-hidden="true" />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}