"use client";
// import type { Metadata } from "next"; // Eliminado, ya no se usa
import { BackgroundDecor } from '@/components/BackgroundDecor';
import NavBar from '@/components/NavBar';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CanvasParticles from '@/components/CanvasParticles';
import { AnimatedGradientBackground } from '@/components/AnimatedGradientBackground';
import { motion } from "framer-motion";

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
  <body className={`${geistSans.variable} ${geistMono.variable} antialiased relative overflow-x-hidden min-h-screen flex flex-col`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const t = localStorage.getItem('theme'); if(t==='dark'){ document.documentElement.classList.add('dark'); document.body.dataset.theme='dark'; } } catch(e){} })();`
          }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <NavBar />
            <AnimatedGradientBackground speedSeconds={80} opacity={0.55} blur={2} />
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
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
