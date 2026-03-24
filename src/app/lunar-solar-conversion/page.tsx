"use client";

import { Suspense } from "react";
import { CalendarConversion } from "@/components/CalendarConversion";
import Link from "next/link";

function ConversionPageContent() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Đổi Ngày Âm Dương</h1>
          <p className="text-muted-foreground">
            Chuyển đổi giữa lịch dương và lịch âm Việt Nam
          </p>
        </div>

        <CalendarConversion />

        <div className="mt-8 grid grid-cols-1 gap-4">
          <Link 
            href="/doi-ngay-duong-sang-am"
            className="p-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors text-center"
          >
            <span className="font-semibold block">Đổi Ngày Dương Sang Âm</span>
            <span className="text-sm text-muted-foreground">Trang dành riêng cho đổi ngày dương sang âm</span>
          </Link>
          <Link 
            href="/doi-ngay-am-sang-duong"
            className="p-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors text-center"
          >
            <span className="font-semibold block">Đổi Ngày Âm Sang Dương</span>
            <span className="text-sm text-muted-foreground">Trang dành riêng cho đổi ngày âm sang dương</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConversionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background p-8 flex items-center justify-center"><p>Đang tải...</p></div>}>
      <ConversionPageContent />
    </Suspense>
  );
}
