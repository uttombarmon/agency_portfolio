import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SessionProvider } from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Agency Portfolio",
    default: "Agency Portfolio - Premium Digital Solutions",
  },
  description: "A premium agency portfolio website showcasing our best work.",
  openGraph: {
    title: "Agency Portfolio",
    description: "A premium agency portfolio website showcasing our best work.",
    url: "https://agency-portfolio.com",
    siteName: "Agency Portfolio",
    images: [
      {
        url: "https://agency-portfolio.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agency Portfolio",
    description: "A premium agency portfolio website showcasing our best work.",
    images: ["https://agency-portfolio.com/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <Header />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
