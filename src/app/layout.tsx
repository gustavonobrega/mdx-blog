import type { Metadata } from "next";
import { Work_Sans, Spline_Sans_Mono } from "next/font/google";

import { BLOG_DESCRIPTION, BLOG_TITLE, LIGHT_TOKENS } from "@/utils/constants";

import "./globals.css";
import type { CSSProperties } from "react";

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
  return (
    <html
      lang="en"
      className={`${mainFont.variable} ${monoFont.variable}`}
      style={LIGHT_TOKENS as CSSProperties}
    >
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
