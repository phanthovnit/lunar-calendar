import type { Metadata } from "next";
import { Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lịch Âm Việt Nam | Xem Lịch Âm Dương",
  description: "Xem lịch âm, lịch dương, ngày lễ âm lịch, giờ hoàng đạo. Ứng dụng xem lịch âm Việt Nam chính xác, hỗ trợ tháng nhuận và ghi chú cá nhân.",
  keywords: ["lịch âm", "lịch dương", "âm lịch", "ngày lễ việt nam", "giờ hoàng đạo", "tháng nhuận"],
  authors: [{ name: "Lịch Âm Việt Nam" }],
  openGraph: {
    title: "Lịch Âm Việt Nam",
    description: "Xem lịch âm, lịch dương, ngày lễ âm lịch, giờ hoàng đạo",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${nunito.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
