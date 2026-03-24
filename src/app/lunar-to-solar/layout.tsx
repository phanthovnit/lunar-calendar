import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đổi Ngày Âm Sang Dương | Tra Cứu Lịch Dương Việt Nam Chính Xác",
  description: "Công cụ chuyển đổi ngày âm lịch sang ngày dương lịch Việt Nam nhanh chóng, chính xác. Tra cứu ngày giỗ, ngày lễ và chuyển đổi lịch âm dương dễ dàng.",
  keywords: ["đổi ngày âm sang dương", "chuyển âm lịch sang dương lịch", "tra cứu ngày dương từ ngày âm", "ngày âm sang dương", "lịch âm dương việt nam"],
  alternates: {
    canonical: "/doi-ngay-am-sang-duong",
  },
};

export default function LunarToSolarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
