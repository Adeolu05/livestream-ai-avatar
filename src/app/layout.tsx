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
  title: "Live Stream AI Avatar | Interactive AI for Live Streaming",
  description: "Revolutionary AI-powered avatar that reads and responds to live stream comments in real-time. Experience the future of interactive live streaming with token-powered AI technology.",
  keywords: ["AI Avatar", "Live Streaming", "Interactive AI", "Stream Chat", "AI Assistant", "Live Stream Bot", "Token AI", "Streaming Technology"],
  authors: [{ name: "Live Stream AI Avatar Team" }],
  creator: "Live Stream AI Avatar",
  publisher: "Live Stream AI Avatar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://livestream-ai-avatar.vercel.app',
    title: 'Live Stream AI Avatar | Interactive AI for Live Streaming',
    description: 'Revolutionary AI-powered avatar that reads and responds to live stream comments in real-time.',
    siteName: 'Live Stream AI Avatar',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Live Stream AI Avatar - Interactive AI for Live Streaming',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Stream AI Avatar | Interactive AI for Live Streaming',
    description: 'Revolutionary AI-powered avatar that reads and responds to live stream comments in real-time.',
    images: ['/og-image.png'],
    creator: '@livestreamaiavatar',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#8b5cf6' },
    { media: '(prefers-color-scheme: dark)', color: '#8b5cf6' },
  ],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
