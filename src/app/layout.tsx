import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: "Beta Mart POS System",
  description: "Point of Sale System untuk Beta Mart",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className="antialiased bg-gray-50"
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
