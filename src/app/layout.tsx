import type { Metadata } from "next";
import { Alex_Brush, Be_Vietnam_Pro, Corinthia, Cormorant_Garamond } from "next/font/google";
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

// Logo kiểu "Old Money": "Mousey" viết tay nét mảnh (chỉ cần chữ Latin không dấu)
const corinthia = Corinthia({
  variable: "--font-corinthia",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Logo header "Thảo Vy" (dưới "Mousey"): Alex Brush — nét tròn, mềm, có đủ dấu tiếng Việt
const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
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
      className={`${cormorant.variable} ${beVietnam.variable} ${corinthia.variable} ${alexBrush.variable}`}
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
