"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { LunarDate, ConversionResult, gregorianToLunar, lunarToGregorian, getLeapMonth } from "@/lib/lunar";

export type ConversionMode = "s2l" | "l2s";

export interface ConversionState {
  mode: ConversionMode;
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
}

interface ConversionResultWithError {
  result: ConversionResult | null;
  error: string | null;
}

export interface UseConversionReturn {
  state: ConversionState;
  result: ConversionResult | null;
  error: string | null;
  setMode: (mode: ConversionMode) => void;
  setDay: (day: number) => void;
  setMonth: (month: number) => void;
  setYear: (year: number) => void;
  setIsLeapMonth: (isLeap: boolean) => void;
  setFromDate: (date: Date) => void;
  setFromLunar: (lunar: LunarDate) => void;
  goToPrevDay: () => void;
  goToNextDay: () => void;
  shareUrl: string;
}

export interface UseConversionOptions {
  fixedMode?: ConversionMode;
}

export function useConversion(options: UseConversionOptions = {}): UseConversionReturn {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getInitialState = (): ConversionState => {
    const dateParam = searchParams.get("date");
    const modeParam = searchParams.get("mode") as ConversionMode | null;
    const today = new Date();

    const mode = options.fixedMode || modeParam || "s2l";

    if (dateParam) {
      // date param is YYYY-MM-DD format
      const parts = dateParam.split("-");
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const day = parseInt(parts[2], 10);
        if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
          return {
            mode,
            day,
            month,
            year,
            isLeapMonth: false,
          };
        }
      }
    }

    return {
      mode,
      day: today.getDate(),
      month: today.getMonth() + 1,
      year: today.getFullYear(),
      isLeapMonth: false,
    };
  };

  const [state, setState] = useState<ConversionState>(getInitialState);

  useEffect(() => {
    const dateStr = `${state.year}-${String(state.month).padStart(2, "0")}-${String(state.day).padStart(2, "0")}`;
    const params = new URLSearchParams();
    params.set("date", dateStr);
    
    // Only set mode in URL if not in fixed mode OR if it's different from default
    if (options.fixedMode) {
      // If fixed, we might not want to clutter URL with mode if it's already implied by path
      // But for consistency with result calculation we keep state.mode correct
    } else if (state.mode !== "s2l") {
      params.set("mode", state.mode);
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [state, pathname, router, options.fixedMode]);

  const { result, error } = useMemo((): ConversionResultWithError => {
    try {
      if (state.mode === "s2l") {
        const date = new Date(state.year, state.month - 1, state.day);
        if (isNaN(date.getTime()) || date.getFullYear() !== state.year || date.getMonth() + 1 !== state.month || date.getDate() !== state.day) {
          return { result: null, error: "Ngày dương lịch không hợp lệ" };
        }
        return { result: gregorianToLunar(date), error: null };
      } else {
        const lunarDate: LunarDate = {
          day: state.day,
          month: state.month,
          year: state.year,
          isLeapMonth: state.isLeapMonth,
        };
        return { result: lunarToGregorian(lunarDate), error: null };
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ngày âm lịch không tồn tại";
      return { result: null, error: message };
    }
  }, [state]);

  const setMode = useCallback((mode: ConversionMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const setDay = useCallback((day: number) => {
    setState((prev) => ({ ...prev, day }));
  }, []);

  const setMonth = useCallback((month: number) => {
    setState((prev) => {
      if (prev.mode === "l2s") {
        const leapMonth = getLeapMonth(prev.year);
        const isLeapMonth = prev.isLeapMonth && month === leapMonth;
        return { ...prev, month, isLeapMonth };
      }
      return { ...prev, month };
    });
  }, []);

  const setYear = useCallback((year: number) => {
    setState((prev) => {
      if (prev.mode === "l2s") {
        const leapMonth = getLeapMonth(year);
        const isLeapMonth = prev.isLeapMonth && prev.month === leapMonth;
        return { ...prev, year, isLeapMonth };
      }
      return { ...prev, year };
    });
  }, []);

  const setIsLeapMonth = useCallback((isLeapMonth: boolean) => {
    setState((prev) => ({ ...prev, isLeapMonth }));
  }, []);

  const setFromDate = useCallback((date: Date) => {
    setState((prev) => ({
      ...prev,
      day: date.getDate(),
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    }));
  }, []);

  const setFromLunar = useCallback((lunar: LunarDate) => {
    setState((prev) => ({
      ...prev,
      day: lunar.day,
      month: lunar.month,
      year: lunar.year,
      isLeapMonth: lunar.isLeapMonth,
    }));
  }, []);

  const goToPrevDay = useCallback(() => {
    setState((prev) => {
      if (prev.mode === "s2l") {
        const current = new Date(prev.year, prev.month - 1, prev.day);
        current.setDate(current.getDate() - 1);
        return {
          ...prev,
          day: current.getDate(),
          month: current.getMonth() + 1,
          year: current.getFullYear(),
        };
      } else {
        return { ...prev, day: prev.day - 1 };
      }
    });
  }, []);

  const goToNextDay = useCallback(() => {
    setState((prev) => {
      if (prev.mode === "s2l") {
        const current = new Date(prev.year, prev.month - 1, prev.day);
        current.setDate(current.getDate() + 1);
        return {
          ...prev,
          day: current.getDate(),
          month: current.getMonth() + 1,
          year: current.getFullYear(),
        };
      } else {
        return { ...prev, day: prev.day + 1 };
      }
    });
  }, []);

  const shareUrl = useMemo(() => {
    const dateStr = `${state.year}-${String(state.month).padStart(2, "0")}-${String(state.day).padStart(2, "0")}`;
    const params = new URLSearchParams();
    params.set("date", dateStr);
    if (state.mode !== "s2l") {
      params.set("mode", state.mode);
    }
    if (typeof window === "undefined") {
      return `${pathname}?${params.toString()}`;
    }
    return `${window.location.origin}${pathname}?${params.toString()}`;
  }, [state, pathname]);

  return {
    state,
    result,
    error,
    setMode,
    setDay,
    setMonth,
    setYear,
    setIsLeapMonth,
    setFromDate,
    setFromLunar,
    goToPrevDay,
    goToNextDay,
    shareUrl,
  };
}
