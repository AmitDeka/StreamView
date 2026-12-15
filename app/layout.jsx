import "./globals.css";
import { Inter, Sora } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { InstallAppFab } from "@/components/common/install-app-fab";
import { GoogleAnalytics } from "@/components/common/google-analytics";
import { StructuredData } from "@/components/common/structured-data";
import { APP_NAME, APP_URL, GA_TRACKING_ID } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport = {
  themeColor: "#09070C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: `${APP_NAME} - Watch Multiple Kick & YouTube Streams Together | Multi View Workspace`,
    template: `%s | ${APP_NAME}`,
  },
  description: "Watch multiple Kick live streams and YouTube broadcasts simultaneously in an adaptive multi-view workspace. Built for gaming fans and the Yatra RP community with custom YouTube URLs, instant swap, and official embed players.",
  keywords: [
    "Kick multi stream",
    "Kick and YouTube multi view",
    "watch Kick and YouTube together",
    "YouTube live multi view",
    "multistream YouTube and Kick",
    "Kick multi view",
    "multi view Kick",
    "Yatra RP live streams",
    "Yatra Roleplay Kick",
    "Yatra RP multi view",
    "watch multiple Kick streams",
    "Kick multi stream viewer",
    "GTA V RP Kick",
    "Hindi Kick streams",
    "Kick multistream",
    "multistream player",
    "YouTube live viewer",
    "Hathoda Kick",
    "Qayzer4 Kick",
    "Soulcity RP Kick",
    "Kick stream multi screen",
    "dual stream viewer",
    "multi live stream watch",
  ],
  authors: [{ name: "Amit Deka", url: "https://github.com/AmitDeka" }],
  creator: "Amit Deka",
  publisher: "StreamView",
  category: "entertainment",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${APP_NAME} - Watch Multiple Kick & YouTube Streams Together | Multi View Workspace`,
    description: "Watch multiple Kick live streams and YouTube broadcasts simultaneously in an adaptive multi-view workspace. Dedicated to gaming and the Yatra RP community.",
    url: APP_URL,
    siteName: APP_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} - Watch Multiple Kick & YouTube Streams Together`,
    description: "Discover related Kick streams and YouTube broadcasts, and watch them simultaneously in an adaptive multi-view interface.",
    creator: "@AmitDeka",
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: APP_NAME,
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || GA_TRACKING_ID;

  return (
    <html lang="en" className={`dark ${inter.variable} ${sora.variable}`}>
      <head>
        <link rel="preconnect" href="https://api.dicebear.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://player.kick.com" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://i.ytimg.com" />
        <link rel="dns-prefetch" href="https://images.kick.com" />
        <StructuredData />
        {gaId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <script
              id="google-tag-init"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-subtle-grid min-h-screen flex flex-col antialiased selection:bg-brand-orange selection:text-white font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <InstallAppFab />
      </body>
    </html>
  );
}
