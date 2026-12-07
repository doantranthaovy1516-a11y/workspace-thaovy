import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Corinthia,
  Dancing_Script,
  Great_Vibes,
  Pinyon_Script,
  Playfair_Display,
} from "next/font/google";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Chữ ký "Thảo Vy": script calligraphy nét thanh–đậm, có đủ dấu tiếng Việt
const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

// Logo kiểu "Old Money": "Mousey" viết tay nét mảnh (chỉ cần chữ Latin không dấu)
const corinthia = Corinthia({
  variable: "--font-corinthia",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Logo: "Thảo Vy" serif Didone đậm, có đủ dấu tiếng Việt
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "vietnamese"],
  weight: "700",
  display: "swap",
});

// "Thảo Vy" ở lời chào đầu trang: copperplate nét mảnh, thanh lịch, có đủ dấu tiếng Việt
const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

// "Thảo Vy" ở mọi chỗ trừ logo header: Chopin Script (1001Fonts, dùng thương mại miễn phí,
// không được sửa file font — giấy phép ở src/fonts/ChopinScript-LICENSE.txt)
const chopinScript = localFont({
  src: "../fonts/ChopinScript.ttf",
  variable: "--font-chopin",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.heroSummary,
  openGraph: {
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.heroSummary,
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable} ${dancingScript.variable} ${greatVibes.variable} ${corinthia.variable} ${playfairDisplay.variable} ${pinyonScript.variable} ${chopinScript.variable}`}
    >
      <body>
        {/* Không có JavaScript thì animation không chạy: hiện ngay mọi khối đang ẩn chờ hiệu ứng */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
