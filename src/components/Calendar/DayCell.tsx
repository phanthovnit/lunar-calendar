"use client";

import { useCalendar } from "@/context/CalendarContext";
import { gregorianToLunar, isToday, isSameMonth, VIETNAMESE_DAY_NAMES } from "@/lib/lunar";
import { getHolidayName } from "@/data/holidays";
import { useStorage } from "@/hooks/useStorage";
import { cn } from "@/lib/utils";
import { StickyNote } from "lucide-react";

interface DayCellProps {
  date: Date;
  onSelect: (date: Date) => void;
}

export function DayCell({ date, onSelect }: DayCellProps) {
  const { currentDate, selectedDate } = useCalendar();
  const { hasNote } = useStorage();

  const lunar = gregorianToLunar(date);
  const isCurrentMonth = isSameMonth(date, currentDate);
  const isTodayDate = isToday(date);
  const isSelected = selectedDate?.toDateString() === date.toDateString();
  const isSunday = date.getDay() === 0;
  const isSaturday = date.getDay() === 6;
  const isWeekend = isSunday || isSaturday;

  const holiday = getHolidayName(lunar.lunarDate.month, lunar.lunarDate.day);
  const noteIndicator = hasNote(date);

  return (
    <button
      onClick={() => onSelect(date)}
      className={cn(
        "flex flex-col items-center justify-start p-2 rounded-lg min-h-[80px] md:min-h-[100px] transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isCurrentMonth ? "bg-background" : "bg-muted/50",
        isWeekend && "weekend-day",
        isTodayDate && "today-highlight",
        isSelected && !isTodayDate && !isWeekend && "bg-accent"
      )}
    >
      <div className="flex flex-col items-center mb-1">
        <span className={cn(
          "text-lg font-semibold",
          !isCurrentMonth && "text-muted-foreground"
        )}>
          {date.getDate()}
        </span>
        <span className={cn(
          "text-xs text-muted-foreground",
          VIETNAMESE_DAY_NAMES[date.getDay()] === "Chủ Nhật" && "text-red-500"
        )}>
          {VIETNAMESE_DAY_NAMES[date.getDay()]}
        </span>
      </div>

      <div className={cn(
        "text-sm",
        lunar.lunarDate.isLeapMonth && "text-orange-600",
        !isCurrentMonth && "text-muted-foreground/60"
      )}>
        {lunar.lunarDate.day}/{lunar.lunarDate.month}
        {lunar.lunarDate.isLeapMonth && <span className="text-xs ml-1">(N)</span>}
      </div>

      {holiday && (
        <div className="text-xs text-red-600 mt-1 truncate max-w-full px-1">
          {holiday}
        </div>
      )}

      {noteIndicator && (
        <StickyNote className="h-3 w-3 text-yellow-500 mt-1" />
      )}
    </button>
  );
}
