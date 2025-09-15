import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Work_Sans, Spline_Sans_Mono } from "next/font/google";

import {
  BLOG_DESCRIPTION,
  BLOG_TITLE,
  DARK_TOKENS,
  LIGHT_TOKENS,
} from "@/utils/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


import "./globals.css";

const mainFont = Work_Sans({
  subsets: ["latin"],
  display: "fallback",
  weight: "variable",
  variable: "--font-family",
});

const monoFont = Spline_Sans_Mono({
  subsets: ["latin"],
  display: "fallback",
  weight: "variable",
  variable: "--font-family-mono",
});

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = "light";

  return (
    <html
      lang="en"
      className={`${mainFont.variable} ${monoFont.variable}`}
      style={
        theme ? (LIGHT_TOKENS as CSSProperties) : (DARK_TOKENS as CSSProperties)
      }
    >
      <body>
        <Header initialTheme={theme} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
