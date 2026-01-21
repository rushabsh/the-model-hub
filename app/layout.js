import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://themodelhub.com"),

  title: {
    default: "THE MODEL HUB",
    template: "%s | THE MODEL HUB",
  },

  description:
    "THE MODEL HUB is a professional modeling & training platform connecting talent with industry opportunities.",

  keywords: [
    "modeling agency",
    "model training",
    "fashion models",
    "talent agency",
    "THE MODEL HUB",
  ],

  authors: [{ name: "THE MODEL HUB" }],
  creator: "THE MODEL HUB",
  publisher: "THE MODEL HUB",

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

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "THE MODEL HUB",
    description:
      "Professional Modeling & Training Platform connecting emerging talent with global opportunities.",
    url: "https://themodelhub.com",
    siteName: "THE MODEL HUB",
    images: [
      {
        url: "https://themodelhub.com/Logo1.jpg",
        width: 1200,
        height: 630,
        alt: "THE MODEL HUB",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "THE MODEL HUB",
    description:
      "Professional Modeling & Training Platform connecting emerging talent with global opportunities.",
    images: ["https://themodelhub.com/Logo1.jpg"],
    creator: "@themodelhub",
  },

  alternates: {
    canonical: "https://themodelhub.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Cloudinary Upload Widget */}
        <script
          src="https://widget.cloudinary.com/v2.0/global/all.js"
          async
        ></script>
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#0A0A0A]`}
      >
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#111",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
            },
          }}
        />
      </body>
    </html>
  );
}
