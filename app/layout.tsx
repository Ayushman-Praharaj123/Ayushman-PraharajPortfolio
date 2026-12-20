import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayushman Praharaj — AI & ML Student Researcher",
  description:
    "Portfolio of Ayushman Praharaj, B.Tech CSE (AI & ML) student and researcher working on edge AI, micro-drone software and full-stack systems.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Ayushman Praharaj",
    description:
      "AI & ML student researcher building edge AI, micro-drone software, and full-stack systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Render per request so the Content-Security-Policy nonce from proxy.ts is applied.
  await connection();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
