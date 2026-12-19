import { Hind_Siliguri, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import ConditionalFooter from "@/components/ConditionalFooter";
import { CartProvider } from "@/context/CartContext";
import CartModal from "@/components/CartModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BottomNav from "@/components/BottomNav";
import VariantPicker from "@/components/VariantPicker";
import { SearchProvider } from "@/context/SearchContext";
import { siteConfig } from "@/lib/siteConfig";
import { Toaster } from "react-hot-toast";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

// Heading font from the redesign
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const siteDescription =
  "চুয়াডাঙ্গার খাঁটি খেজুরের গুড়, অর্গানিক ঘি, ফুলের মধু ও ঘানি ভাঙা সরিষার তেল — সরাসরি গাছি ও কৃষকের কাছ থেকে। সারা দেশে ক্যাশ অন ডেলিভারি।";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Vaizans Organic — খাঁটি খেজুরের গুড়, ঘি, মধু ও সরিষার তেল",
    template: "%s | Vaizans Organic",
  },
  description: siteDescription,
  keywords: [
    "খেজুরের গুড়",
    "পাটালি গুড়",
    "ঝোলা গুড়",
    "চুয়াডাঙ্গার গুড়",
    "খাঁটি ঘি",
    "খাঁটি মধু",
    "সরিষার তেল",
    "organic food Bangladesh",
    "Vaizans Organic",
  ],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "Vaizans Organic",
    title: "Vaizans Organic — খাঁটি খেজুরের গুড়, ঘি, মধু ও সরিষার তেল",
    description: siteDescription,
    images: [{ url: "/bannersilder/gur-patali.png", alt: "খেজুরের পাটালি গুড়" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <script
          async

          // crossOrigin="anonymous"
          src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v19.0"
        ></script>
      </head>
      <body
        className={`${notoSansBengali.variable} ${hindSiliguri.variable} antialiased`}
        suppressHydrationWarning
      >
        <CartProvider>
          <SearchProvider>
          <ConditionalNavbar />
          {children}
          <ConditionalFooter />
          <BottomNav />
          <CartModal />
          <VariantPicker />
          <FloatingWhatsApp />
          </SearchProvider>
          <Toaster
  position="top-center"
  toastOptions={{
    duration: 2000,
    style: {
      borderRadius: "10px",
      padding: "14px 18px",
      fontSize: "15px",
      fontWeight: "500",
      boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
    },

    // SUCCESS TOAST
    success: {
      style: {
        background: "#ffffff",
        color: "#1F4D2B",
        border: "1px solid #1F4D2B20",
      },

    },

    // ERROR TOAST
    error: {
      style: {
        background: "#ffffff",
        color: "#dc2626",
        border: "1px solid #dc262620",
      },
      iconTheme: {
        primary: "#dc2626",
        secondary: "#ffffff",
      },
    },
  }}
/>

        </CartProvider>
      </body>
    </html>
  );
}
