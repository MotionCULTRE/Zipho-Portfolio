import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ziphozenkosi Ndlovu | Research & Technology Communications",
  description:
    "Communications lead working across African-led clinical research, youth advocacy and African-language AI.",
  keywords: [
    "Ziphozenkosi Ndlovu",
    "youth leadership",
    "health advocacy",
    "strategic communications",
    "research communications",
    "African-language AI",
    "science communication",
    "Zimbabwe",
    "UNDP Impact 2025",
  ],
  authors: [{ name: "Ziphozenkosi Ndlovu" }],
  creator: "Ziphozenkosi Ndlovu",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/favicon.png", type: "image/png", sizes: "256x256" }],
  },
  openGraph: {
    title: "Ziphozenkosi Ndlovu | Research & Technology Communications",
    description:
      "Communications lead working across African-led clinical research, youth advocacy and African-language AI.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ziphozenkosi Ndlovu | Research & Technology Communications",
    description:
      "Communications lead working across African-led clinical research, youth advocacy and African-language AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
