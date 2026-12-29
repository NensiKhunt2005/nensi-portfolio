
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nensi Khunt | Python Developer & AI/ML Enthusiast",
    template: "%s | Nensi Khunt",
  },

  description:
    "I'm Nensi Khunt, a Python Developer specializing in backend development, FastAPI, Django, REST APIs, web scraping, data analysis and AI/ML solutions. Explore my projects and freelance services.",

  keywords: [
    "Nensi Khunt",
    "Python Developer",
    "Python Developer in India",
    "AI ML Developer",
    "Backend Developer",
    "FastAPI Developer",
    "Django Developer",
    "REST API Development",
    "Python Automation",
    "Web Scraping",
    "Data Science",
    "Machine Learning",
    "Freelance Python Developer",
  ],

  authors: [
    {
      name: "Nensi Khunt",
      url: "https://github.com/NensiKhunt2005",
    },
  ],

  creator: "Nensi Khunt",
  publisher: "Nensi Khunt",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Nensi Khunt | Python Developer & AI/ML Enthusiast",
    description:
      "Explore Nensi Khunt's portfolio featuring Python development, backend APIs, AI/ML projects, automation and data science solutions.",
    siteName: "Nensi Khunt Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nensi Khunt | Python Developer & AI/ML Enthusiast",
    description:
      "Python Developer specializing in backend development, APIs, automation and AI/ML solutions.",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
