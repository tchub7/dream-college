import type { Metadata } from "next";
import {
  Inter,
  Mona_Sans,
  Martian_Mono,
  Spline_Sans_Mono,
} from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";

import Footer from "./(website)/footer/page";
import AppTheme from "@/provider/theme/AppTheme";
import Ribbon from "@/provider/ribbon/Ribbon";
import NavigationBar from "@/provider/navbar/NavigationBar";

// Primary font: All application content
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona-sans",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian-mono",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-sans-mono",
});

export const metadata: Metadata = {
  title: "Dream Defence Academy",
  description: "Dream Defence Academy website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        inter.variable,
        monaSans.variable,
        splineSansMono.variable,
        martianMono.variable,
        "h-full antialiased",
      )}
    >
      <body className="bg-surface text-foreground flex min-h-full flex-col font-sans">
        <AppTheme>
          <Ribbon />
          <NavigationBar />
          {/* <NavigationMenu /> */}
          {children}
          {/* <BreakpointIndicator /> */}
          <Footer />
        </AppTheme>
      </body>
    </html>
  );
}
