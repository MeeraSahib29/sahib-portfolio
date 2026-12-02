import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Meera Sahib A | UI/UX Designer & Frontend Developer",
  description:
    "Portfolio of Mohamed Meera Sahib A, a UI/UX Designer and Frontend Developer crafting intuitive, accessible, and visually engaging digital experiences.",
  keywords: [
    "Mohamed Meera Sahib A",
    "UI/UX Designer",
    "Frontend Developer",
    "Figma",
    "Adobe XD",
    "Portfolio",
    "Ramanathapuram",
  ],
  authors: [{ name: "Mohamed Meera Sahib A" }],
  openGraph: {
    title: "Mohamed Meera Sahib A — UI/UX Designer & Frontend Developer",
    description:
      "Designing digital experiences that feel effortless. Explore UI/UX case studies, wireframes, and frontend projects by Mohamed Meera Sahib A.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-neutral-900 antialiased transition-colors duration-300 selection:bg-orange-500/25 selection:text-neutral-900 dark:bg-[#09090B] dark:text-[#F5F5F5] dark:selection:text-[#F5F5F5]">
        {children}
      </body>
    </html>
  );
}
