import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đổi Ngày Âm Dương | Chuyển Đổi Lịch Dương Sang Âm",
  description: "Công cụ chuyển đổi ngày dương lịch sang âm lịch và ngược lại. Tra cứu ngày sinh âm lịch, ngày giỗ, ngày lễ Việt Nam. Hỗ trợ tháng nhuận và xem can chi.",
  keywords: ["đổi ngày âm dương", "đổi ngày dương sang âm", "đổi ngày âm sang dương", "tra cứu âm lịch", "ngày sinh âm lịch", "tháng nhuận", "can chi"],
  authors: [{ name: "Lịch Âm Việt Nam" }],
  openGraph: {
    title: "Đổi Ngày Âm Dương",
    description: "Chuyển đổi giữa lịch dương và lịch âm Việt Nam",
    type: "website",
    locale: "vi_VN",
  },
  alternates: {
    canonical: "/doi-ngay-am-duong",
  },
};

export default function ConversionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
