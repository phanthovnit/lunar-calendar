"use client";

import { useState, useMemo } from "react";
import { isLeapMonthInYear, getLeapMonth } from "@/lib/lunar";
import lunarCalendar from "lunar-calendar";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DateInputProps {
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
  onDayChange: (day: number) => void;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onLeapMonthChange: (isLeap: boolean) => void;
  onPrev?: () => void;
  onNext?: () => void;
  mode: "s2l" | "l2s";
}

function getLunarMonthDays(year: number, month: number, isLeapMonth: boolean): number {
  // Try day 30 first - if it exists, month has 30 days, otherwise 29
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lib = lunarCalendar as any;
  const result30 = lib.lunarToSolar(year, month, 30, isLeapMonth);
  if (result30 && result30.year !== 0 && result30.year !== undefined) {
    return 30;
  }
  const result29 = lib.lunarToSolar(year, month, 29, isLeapMonth);
  if (result29 && result29.year !== 0 && result29.year !== undefined) {
    return 29;
  }
  return 30; // fallback
}

export function DateInput({
  day,
  month,
  year,
  isLeapMonth,
  onDayChange,
  onMonthChange,
  onYearChange,
  onLeapMonthChange,
  onPrev,
  onNext,
  mode,
}: DateInputProps) {
  const leapMonthValue = useMemo(() =>
    mode === "l2s" && year >= 1900 && year <= 2100 ? getLeapMonth(year) : 0
  , [mode, year]);

  const maxDays = useMemo(() => {
    if (mode === "l2s" && year >= 1900 && year <= 2100) {
      return getLunarMonthDays(year, month, isLeapMonth);
    }
    return mode === "l2s" ? 30 : 31;
  }, [mode, year, month, isLeapMonth]);

  const handleYearChange = (newYear: number) => {
    onYearChange(newYear);
  };

  const handleMonthChange = (newMonth: number) => {
    onMonthChange(newMonth);
  };

  return (
    <>
      <div className="flex items-end gap-2 flex-wrap">
        {onPrev && (
          <Button variant="outline" size="icon" onClick={onPrev} className="h-10 w-10">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        )}

        {/* Day */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">Ngày</label>
          <input
            type="number"
            min={1}
            max={maxDays}
            value={day}
            onChange={(e) => onDayChange(Math.max(1, Math.min(maxDays, parseInt(e.target.value) || 1)))}
            className="w-20 h-10 px-3 rounded-lg border border-input bg-background text-sm text-center"
          />
        </div>

        {/* Month */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">Tháng</label>
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => handleMonthChange(Math.max(1, Math.min(12, parseInt(e.target.value) || 1)))}
            className="w-20 h-10 px-3 rounded-lg border border-input bg-background text-sm text-center"
          />
        </div>

        {/* Year */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">Năm</label>
          <input
            type="number"
            min={1900}
            max={2100}
            value={year}
            onChange={(e) => handleYearChange(Math.max(1900, Math.min(2100, parseInt(e.target.value) || 1900)))}
            className="w-24 h-10 px-3 rounded-lg border border-input bg-background text-sm text-center"
          />
        </div>

        {onNext && (
          <Button variant="outline" size="icon" onClick={onNext} className="h-10 w-10">
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}

        {/* Leap Month Toggle */}
        {mode === "l2s" && leapMonthValue !== 0 && leapMonthValue === month && (
          <div className="flex items-center gap-2 h-10 px-1">
            <input
              type="checkbox"
              id="leapMonth"
              checked={isLeapMonth}
              onChange={(e) => onLeapMonthChange(e.target.checked)}
              className="w-4 h-4 rounded border-input"
            />
            <label htmlFor="leapMonth" className="text-sm whitespace-nowrap">
              Tháng {month} Nhuận
            </label>
          </div>
        )}
      </div>
    </>
  );
}
