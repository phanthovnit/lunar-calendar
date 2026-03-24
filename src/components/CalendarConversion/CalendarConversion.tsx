"use client";

import { useConversion, ConversionMode } from "@/hooks/useConversion";
import { ConversionForm } from "./ConversionForm";
import { ConversionResult } from "./ConversionResult";

interface CalendarConversionProps {
  fixedMode?: ConversionMode;
}

export function CalendarConversion({ fixedMode }: CalendarConversionProps) {
  const {
    state,
    result,
    error,
    setMode,
    setDay,
    setMonth,
    setYear,
    setIsLeapMonth,
    goToPrevDay,
    goToNextDay,
    shareUrl,
  } = useConversion({ fixedMode });

  return (
    <div className="flex flex-col gap-6">
      <ConversionForm
        mode={state.mode}
        day={state.day}
        month={state.month}
        year={state.year}
        isLeapMonth={state.isLeapMonth}
        fixedMode={fixedMode}
        onModeChange={setMode}
        onDayChange={setDay}
        onMonthChange={setMonth}
        onYearChange={setYear}
        onLeapMonthChange={setIsLeapMonth}
        onPrevDay={goToPrevDay}
        onNextDay={goToNextDay}
      />

      {error ? (
        <div className="p-4 rounded-xl border border-destructive/50 bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      ) : result ? (
        <ConversionResult result={result} mode={state.mode} shareUrl={shareUrl} />
      ) : null}
    </div>
  );
}
