import type React from "react";
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aminur Rashid Reza | Full Stack Developer Portfolio",
  description:
    "Full Stack Developer specializing in Next.js and React. Explore my work in web development, QA testing, and full-stack solutions.",
  keywords: [
    "Aminur Rashid Reza",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Portfolio",
    "Web Developer",
  ],
  authors: [{ name: "Aminur Rashid Reza" }],
  openGraph: {
    title: "Aminur Rashid Reza | Full Stack Developer Portfolio",
    description: "Full Stack Developer specializing in Next.js and React",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/logo.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/logo.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
