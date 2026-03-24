declare module "lunar-calendar" {
  interface LunarResult {
    lunarDay: number;
    lunarMonth: number;
    lunarYear: number;
    isLeapMonth: boolean;
    leapMonth?: number;
  }

  interface SolarResult {
    day: number;
    month: number;
    year: number;
  }

  interface LunarCalendar {
    solarToLunar(year: number, month: number, day: number): LunarResult;
    lunarToSolar(year: number, month: number, day: number, isLeapMonth?: boolean): SolarResult;
  }

  const lunarCalendar: LunarCalendar;
  export = lunarCalendar;
}
