"use client";

import { Suspense } from "react";
import { CalendarConversion } from "@/components/CalendarConversion";

function LunarToSolarContent() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Đổi Ngày Âm Sang Dương</h1>
          <p className="text-muted-foreground">
            Chuyển đổi lịch âm sang dương lịch Việt Nam chính xác
          </p>
        </div>

        <CalendarConversion fixedMode="l2s" />
      </div>
    </div>
  );
}

export default function LunarToSolarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background p-8 flex items-center justify-center"><p>Đang tải...</p></div>}>
      <LunarToSolarContent />
    </Suspense>
  );
}
