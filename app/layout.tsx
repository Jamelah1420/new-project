import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI PPT Generator - Create Professional PowerPoint Slides from Any Topic or File",
  description: "Type a topic or upload files like Excel, CSV, and PDF. Our AI understands your content and builds professional PowerPoint slides automatically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
