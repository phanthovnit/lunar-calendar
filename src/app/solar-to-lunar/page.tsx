"use client";

import { Suspense } from "react";
import { CalendarConversion } from "@/components/CalendarConversion";

function SolarToLunarContent() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Đổi Ngày Dương Sang Âm</h1>
          <p className="text-muted-foreground">
            Chuyển đổi lịch dương sang âm lịch Việt Nam chính xác
          </p>
        </div>

        <CalendarConversion fixedMode="s2l" />
      </div>
    </div>
  );
}

export default function SolarToLunarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background p-8 flex items-center justify-center"><p>Đang tải...</p></div>}>
      <SolarToLunarContent />
    </Suspense>
  );
}
