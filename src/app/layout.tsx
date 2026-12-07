import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Bodoni_Moda,
  Cormorant_Garamond,
  Dancing_Script,
  Great_Vibes,
  Pinyon_Script,
} from "next/font/google";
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

// Logo tầng trên "MOUSEY": Didone cao, tương phản nét thanh–đậm mạnh (chỉ cần chữ Latin không dấu)
const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// "Thảo Vy" ở lời chào đầu trang: copperplate nét mảnh, thanh lịch, có đủ dấu tiếng Việt
const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin", "vietnamese"],
  weight: "400",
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
      className={`${cormorant.variable} ${beVietnam.variable} ${dancingScript.variable} ${greatVibes.variable} ${bodoniModa.variable} ${pinyonScript.variable}`}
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
