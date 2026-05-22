import NProgressProvider from "@/components/NProgress";
import {
  absoluteUrl,
  createPersonJsonLd,
  createWebsiteJsonLd,
  getSiteUrl,
  jsonLdScriptContent,
  ownerName,
  siteDescription,
  siteName,
} from "@/lib/seo";
import QueryProvider from "@/provider/QueryProvider";
import type { Metadata } from "next";
import { Roboto_Slab, Montserrat } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { SpeedInsights } from "@vercel/speed-insights/next";
const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-roboto-slab",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    template: `%s | ${siteName}`,
    default: `${ownerName} - Software Engineer Portfolio`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: ownerName, url: getSiteUrl() }],
  creator: ownerName,
  publisher: ownerName,
  keywords: [
    "Ngo Dang Khoa",
    "Khoa Ngo",
    "Software Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: `${ownerName} - Software Engineer Portfolio`,
    description: siteDescription,
    images: [
      {
        url: "/ava.jpg",
        width: 1200,
        height: 800,
        alt: ownerName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ownerName} - Software Engineer Portfolio`,
    description: siteDescription,
    images: [absoluteUrl("/ava.jpg")],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootJsonLd = [createPersonJsonLd(), createWebsiteJsonLd()];

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${robotoSlab.variable} antialiased relative min-h-screen`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScriptContent(rootJsonLd),
          }}
        />
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <QueryProvider>
            <Suspense fallback={null}>
              <NProgressProvider>
                <div className="">{children}</div>
              </NProgressProvider>
            </Suspense>
          </QueryProvider>
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
