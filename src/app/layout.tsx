import type { Metadata } from "next";
import { Analytics } from "@/components/analytics";
import { SITE_NAME, SITE_PAGES, SITE_URL } from "@/lib/site-seo";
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
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_PAGES["/"].title} | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: SITE_PAGES["/"].description,
  applicationName: SITE_NAME,
  icons: {
    icon: [{ url: "/favicon-192.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  verification: { google: "6XVuxf-fpxwQMoI0BLn6HecBqeKTE06A8cWpGfv2kos" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
