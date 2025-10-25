import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { cn } from "@/lib/utils";
import { BYekan, Shabnam_Light, BYekanBold } from "../../public/index";
import Providers from "./components/Providers";
import ConditionalLayout from "@/app/components/ConditionalLayout";
import { InitialLoadingProvider } from "./contexts/InitialLoadingContext";
import { CategoryProvider } from "./contexts/CategoryContext";
import UserEngagement from "./components/UserEngagement";
import ServiceWorkerRegistration from "./components/ServiceWorkerRegistration";
import CookieConsent from "./components/CookieConsent";

export const metadata: Metadata = {
  title: {
    default: "نیما تحریر - فروشگاه آنلاین لوازم التحریر",
    template: "%s | نیما تحریر"
  },
  description: "فروشگاه آنلاین نیما تحریر - خرید انواع لوازم التحریر، قلم، دفتر، رنگ، و لوازم مدرسه با بهترین قیمت و کیفیت",
  keywords: ["نیما تحریر", "فروشگاه لوازم التحریر", "خرید آنلاین قلم", "دفتر", "رنگ", "لوازم مدرسه"],
  authors: [{ name: "نیما تحریر" }],
  creator: "نیما تحریر",
  publisher: "نیما تحریر",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "https://your-domain.com",
    title: "نیما تحریر - فروشگاه آنلاین لوازم التحریر",
    description: "فروشگاه آنلاین نیما تحریر - خرید انواع لوازم التحریر، قلم، دفتر، رنگ، و لوازم مدرسه با بهترین قیمت و کیفیت",
    siteName: "نیما تحریر",
  },
  twitter: {
    card: "summary_large_image",
    title: "نیما تحریر - فروشگاه آنلاین لوازم التحریر",
    description: "فروشگاه آنلاین نیما تحریر - خرید انواع لوازم التحریر، قلم، دفتر، رنگ، و لوازم مدرسه با بهترین قیمت و کیفیت",
  },
  verification: {
    google: "your-google-verification-code",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="theme-color" content="#4f46e5" />
      </head>
      <body className={cn("font-yekan", BYekan.variable, Shabnam_Light.variable, BYekanBold.variable)}>
        {/* ✅ همه Providerها اینجا */}
        <Providers>
          <InitialLoadingProvider>
            <CategoryProvider>
              <ConditionalLayout>{children}</ConditionalLayout>
            </CategoryProvider>
          </InitialLoadingProvider>
        </Providers>
        
        <UserEngagement />
        <ServiceWorkerRegistration />
        <CookieConsent />

        {/* اگر واقعا نیاز داری */}
        <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
      </body>
    </html>
  );
}