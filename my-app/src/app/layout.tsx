import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Premium Footwear Collection",
    template: "%s | Premium Footwear"
  },
  description: "Discover the perfect blend of style and comfort. Premium footwear for every occasion with cutting-edge performance technology and bold, modern design.",
  keywords: ["footwear", "shoes", "sneakers", "sports shoes", "casual shoes", "formal shoes", "premium footwear", "comfort", "style"],
  authors: [{ name: "Premium Footwear Team" }],
  creator: "Premium Footwear",
  publisher: "Premium Footwear",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://premium-footwear.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://premium-footwear.com',
    title: 'Premium Footwear Collection',
    description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion.',
    siteName: 'Premium Footwear',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Premium Footwear Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Footwear Collection',
    description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion.',
    images: ['/images/og-image.jpg'],
  },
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a23',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0a0a23" />
        <meta name="msapplication-TileColor" content="#0a0a23" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
