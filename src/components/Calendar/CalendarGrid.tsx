"use client";

import { useCalendar } from "@/context/CalendarContext";
import { getMonthDays } from "@/lib/lunar";
import { DayCell } from "./DayCell";
import { VIETNAMESE_DAY_NAMES } from "@/lib/lunar";

interface CalendarGridProps {
  onSelectDate: (date: Date) => void;
}

export function CalendarGrid({ onSelectDate }: CalendarGridProps) {
  const { currentDate } = useCalendar();
  const days = getMonthDays(currentDate.getFullYear(), currentDate.getMonth());

  const weekDays = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  return (
    <div className="w-full">
      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-sm font-medium py-2 ${
              index === 0 || index === 6
                ? "bg-weekend-day text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => (
          <DayCell key={index} date={date} onSelect={onSelectDate} />
        ))}
      </div>
    </div>
  );
}
