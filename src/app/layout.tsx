import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Praveen Choudhary — Security Researcher",
  description:
    "Independent Security Researcher. Windows kernel vulnerability research, bug bounty hunting, and OSINT.",
  openGraph: {
    title: "Praveen Choudhary — Security Researcher",
    description:
      "Independent Security Researcher. Windows kernel vulnerability research, bug bounty hunting, and OSINT.",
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground font-sans antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
