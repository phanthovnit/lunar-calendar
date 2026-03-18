declare module "lunar-calendar" {
  interface LunarResult {
    lunarDay: number;
    lunarMonth: number;
    lunarYear: number;
    isLeapMonth: boolean;
    leapMonth?: number;
  }

  interface SolarResult {
    solarDay: number;
    solarMonth: number;
    solarYear: number;
  }

  interface LunarCalendar {
    solarToLunar(year: number, month: number, day: number): LunarResult;
    lunarToSolar(year: number, month: number, day: number, isLeapMonth?: boolean): SolarResult;
  }

  const lunarCalendar: LunarCalendar;
  export = lunarCalendar;
}
