import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Riuma STD — Slamet Rifaudin | Developer & Creative Technologist",
  description:
    "Personal portfolio of Slamet Rifaudin, an Informatics Engineering student exploring software development, design, network security, automation, IoT, and creative technology.",
  keywords: [
    "Slamet Rifaudin",
    "RIUMA STD",
    "Riuma Studio",
    "Developer Portfolio",
    "Creative Technologist",
    "Informatics Engineering",
    "Universitas Muhammadiyah Magelang",
    "Software Quality",
    "RiuQA",
    "Veloce POS",
    "IoT",
    "ESP32",
    "Network Security",
  ],
  authors: [{ name: "Slamet Rifaudin", url: "https://riuma.studio" }],
  creator: "Slamet Rifaudin",
  publisher: "RIUMA STD",
  metadataBase: new URL("https://riuma.studio"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://riuma.studio",
    title: "Riuma STD — Slamet Rifaudin | Developer & Creative Technologist",
    description:
      "Digital work, software engineering, and visual systems built with craft and restraint.",
    siteName: "RIUMA STD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riuma STD — Slamet Rifaudin | Developer & Creative Technologist",
    description:
      "Digital work, software engineering, and visual systems built with craft and restraint.",
    creator: "@slametrifaudin",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
