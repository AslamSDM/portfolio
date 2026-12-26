import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import { cn } from "@/lib/utils";
import resume from "@/data/resume.json";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Aslam S | Lead AI Engineer",
  description: resume.metaDescription,
  metadataBase: new URL("https://aslamsdm.vercel.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "Mohammed Aslam S",
    "Software Engineer",
    "Blockchain Developer",
    "AI Engineer",
    "Rust",
    "Go",
    "TypeScript",
    "Next.js",
    "Solidity",
    "Full Stack Developer",
  ],
  authors: [{ name: "Mohammed Aslam S", url: "https://aslamsdm.vercel.app" }],
  creator: "Mohammed Aslam S",
  openGraph: {
    title: "Mohammed Aslam S | Lead AI Engineer",
    description: resume.metaDescription,
    url: "https://aslamsdm.vercel.app",
    siteName: "Mohammed Aslam S",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "Mohammed Aslam S - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "hey I'm aslam",
    description: resume.metaDescription,
    images: ["/twitter-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "", // Add Google Search Console verification code here if available
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", figtree.variable)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
