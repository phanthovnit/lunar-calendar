import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đổi Ngày Dương Sang Âm | Tra Cứu Lịch Âm Việt Nam Chính Xác",
  description: "Công cụ chuyển đổi ngày dương lịch sang ngày âm lịch Việt Nam nhanh chóng, chính xác. Hỗ trợ xem can chi ngày, tháng, năm và các ngày lễ quan trọng.",
  keywords: ["đổi ngày dương sang âm", "chuyển dương lịch sang âm lịch", "tra cứu ngày sinh âm lịch", "ngày dương sang âm", "lịch âm việt nam"],
  alternates: {
    canonical: "/doi-ngay-duong-sang-am",
  },
};

export default function SolarToLunarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
