import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
 title: "Chess Platform",
description: "Chess players, tournaments and results",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white">

  <nav className="bg-gray-900 p-4 flex gap-8 text-lg">

    <a href="/" className="hover:text-gray-400">
      Home
    </a>

    <a href="/players" className="hover:text-gray-400">
      Players
    </a>

    <a href="/tournaments" className="hover:text-gray-400">
      Tournaments
    </a>

  </nav>

  {children}

</body>
    </html>
  );
}
