"use client";
import { BackgroundDecor } from '@/components/BackgroundDecor';
import NavBar from '@/components/NavBar';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CanvasParticles from '@/components/CanvasParticles';
import { AnimatedGradientBackground } from '@/components/AnimatedGradientBackground';
import { motion } from "framer-motion";
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
  <body
    className={`${geistSans.variable} ${geistMono.variable} subpixel-antialiased relative overflow-x-hidden min-h-screen flex flex-col`}
    suppressHydrationWarning
    data-theme={typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark' ? 'dark' : undefined}
  >
        <ThemeProvider>
          <LanguageProvider>
            <NavBar />
              <AnimatedGradientBackground speedSeconds={80} opacity={0.2} blur={2} />
            <BackgroundDecor />
            <CanvasParticles />
            <motion.main
              initial={{ opacity: 0, filter: 'blur(14px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="relative z-10 flex-1"
            >
              {children}
            </motion.main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
