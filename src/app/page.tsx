"use client";

import { useState } from "react";
import { CalendarProvider, useCalendar } from "@/context/CalendarContext";
import { CalendarHeader, CalendarGrid } from "@/components/Calendar";
import { DayDetailDialog } from "@/components/DayDetail";
import Link from "next/link";

function CalendarApp() {
  const { selectedDate, setSelectedDate } = useCalendar();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setSelectedDate(null);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-bold mb-2">Lịch Âm Việt Nam</h1>
          <p className="text-muted-foreground">
            Xem lịch âm, lịch dương, ngày lễ và giờ hoàng đạo
          </p>
        </div>

        <div className="bg-card rounded-lg shadow-sm border p-4 md:p-6">
          <CalendarHeader />
          <CalendarGrid onSelectDate={handleSelectDate} />
        </div>

        <DayDetailDialog
          date={selectedDate}
          open={dialogOpen}
          onOpenChange={handleDialogOpenChange}
        />

        <div className="mt-12 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link 
            href="/doi-ngay-duong-sang-am"
            className="p-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors"
          >
            <span className="font-semibold block text-primary">Đổi Ngày Dương Sang Âm</span>
            <span className="text-sm text-muted-foreground">Chuyển đổi lịch dương sang âm lịch Việt Nam</span>
          </Link>
          <Link 
            href="/doi-ngay-am-sang-duong"
            className="p-4 rounded-xl border border-border bg-card hover:bg-accent transition-colors"
          >
            <span className="font-semibold block text-primary">Đổi Ngày Âm Sang Dương</span>
            <span className="text-sm text-muted-foreground">Chuyển đổi lịch âm sang dương lịch chính xác</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <CalendarProvider>
      <CalendarApp />
    </CalendarProvider>
  );
}
