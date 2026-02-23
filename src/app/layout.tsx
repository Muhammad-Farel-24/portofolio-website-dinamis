import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Portfolio",
  description: "Personal Portfolio with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
