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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8FD" },
    { media: "(prefers-color-scheme: dark)", color: "#13111C" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "Kick Multiview & YouTube Multi Stream | StreamView",
    template: `%s | ${APP_NAME}`,
  },
  description: "Watch up to 6 Kick & YouTube live streams together for free. No login, 1-click Solo Audio, Stage View, custom YouTube links & live Yatra RP discovery.",
  keywords: [
    "kick multiview",
    "multi kick stream",
    "multiview kick",
    "kick multi view",
    "multi view kick",
    "watch multiple kick streams",
    "Kick and YouTube multi view",
    "watch Kick and YouTube together",
    "YouTube live multi view",
    "multistream YouTube and Kick",
    "yatrarp",
    "yatra rp live",
    "Yatra RP live streams",
    "Yatra Roleplay Kick",
    "Yatra RP multi view",
    "Kick multi stream viewer",
    "GTA V RP Kick",
    "Hindi Kick streams",
    "Kick multistream",
    "multistream player",
    "YouTube live viewer",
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
    title: "Kick Multiview & YouTube Multi Stream | StreamView",
    description: "Watch up to 6 Kick & YouTube live streams side-by-side for free. Features Stage View, Equal Grid, 1-click Solo Audio, and live Yatra RP discovery.",
    url: APP_URL,
    siteName: APP_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kick Multiview & YouTube Multi Stream | StreamView",
    description: "Watch up to 6 Kick & YouTube live streams together for free with Stage View, Solo Audio, and real-time discovery.",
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
    <html lang="en" suppressHydrationWarning className={`dark ${inter.variable} ${sora.variable}`}>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('streamview_theme');var p=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';var t=(s==='light'||s==='dark')?s:p;var r=document.documentElement;if(t==='dark'){r.classList.add('dark');r.classList.remove('light');r.style.colorScheme='dark';}else{r.classList.remove('dark');r.classList.add('light');r.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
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
      <body className="bg-subtle-grid min-h-screen flex flex-col antialiased selection:bg-brand-gold selection:text-brand-contrast font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <InstallAppFab />
      </body>
    </html>
  );
}
