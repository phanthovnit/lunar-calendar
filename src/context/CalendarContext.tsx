"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface CalendarState {
  currentDate: Date;
  selectedDate: Date | null;
  viewMode: "month";
}

interface CalendarContextType extends CalendarState {
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;
  setSelectedDate: (date: Date | null) => void;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CalendarState>({
    currentDate: new Date(),
    selectedDate: null,
    viewMode: "month" as const,
  });

  const goToNextMonth = useCallback(() => {
    setState((prev) => {
      const next = new Date(prev.currentDate);
      next.setMonth(next.getMonth() + 1);
      return { ...prev, currentDate: next };
    });
  }, []);

  const goToPrevMonth = useCallback(() => {
    setState((prev) => {
      const prevMonth = new Date(prev.currentDate);
      prevMonth.setMonth(prevMonth.getMonth() - 1);
      return { ...prev, currentDate: prevMonth };
    });
  }, []);

  const goToToday = useCallback(() => {
    setState((prev) => ({ ...prev, currentDate: new Date() }));
  }, []);

  const setSelectedDate = useCallback((date: Date | null) => {
    setState((prev) => ({ ...prev, selectedDate: date }));
  }, []);

  return (
    <CalendarContext.Provider
      value={{
        ...state,
        goToNextMonth,
        goToPrevMonth,
        goToToday,
        setSelectedDate,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
}
