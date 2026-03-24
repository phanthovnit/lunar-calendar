"use client";

import { ConversionMode } from "@/hooks/useConversion";
import { DateInput } from "./DateInput";
import Link from "next/link";

interface ConversionFormProps {
  mode: ConversionMode;
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
  fixedMode?: ConversionMode;
  onModeChange: (mode: ConversionMode) => void;
  onDayChange: (day: number) => void;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onLeapMonthChange: (isLeap: boolean) => void;
  onPrevDay: () => void;
  onNextDay: () => void;
}

export function ConversionForm({
  mode,
  day,
  month,
  year,
  isLeapMonth,
  fixedMode,
  onModeChange,
  onDayChange,
  onMonthChange,
  onYearChange,
  onLeapMonthChange,
  onPrevDay,
  onNextDay,
}: ConversionFormProps) {
  return (
    <div className="flex flex-col gap-4 p-4 rounded-xl border border-border bg-card">
      {/* Mode Selector */}
      {!fixedMode && (
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="mode"
              value="s2l"
              checked={mode === "s2l"}
              onChange={() => onModeChange("s2l")}
              className="w-4 h-4"
            />
            <span className="text-sm">Dương → Âm</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="mode"
              value="l2s"
              checked={mode === "l2s"}
              onChange={() => onModeChange("l2s")}
              className="w-4 h-4"
            />
            <span className="text-sm">Âm → Dương</span>
          </label>
        </div>
      )}

      {fixedMode && (
        <div className="text-sm">
          {fixedMode === "s2l" ? (
            <Link 
              href="/doi-ngay-am-sang-duong" 
              className="text-primary hover:underline"
            >
              Chuyển sang đổi ngày Âm sang Dương
            </Link>
          ) : (
            <Link 
              href="/doi-ngay-duong-sang-am" 
              className="text-primary hover:underline"
            >
              Chuyển sang đổi ngày Dương sang Âm
            </Link>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="w-full">
        <DateInput
          day={day}
          month={month}
          year={year}
          isLeapMonth={isLeapMonth}
          onDayChange={onDayChange}
          onMonthChange={onMonthChange}
          onYearChange={onYearChange}
          onLeapMonthChange={onLeapMonthChange}
          onPrev={onPrevDay}
          onNext={onNextDay}
          mode={mode}
        />
      </div>
    </div>
  );
}
