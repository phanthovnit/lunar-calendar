import lunarCalendar from "lunar-calendar";

// Vietnamese day names
export const VIETNAMESE_DAY_NAMES = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

// Heavenly Stems (Thiên Can)
export const HEAVENLY_STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];

// Earthly Branches (Địa Chi)
export const EARTHLY_BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

// Lunar Hours (Giờ)
export const LUNAR_HOURS = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeapMonth: boolean;
}

export interface LunarInfo {
  lunarDate: LunarDate;
  lunarYearName: string; // e.g., "Bính Ngọ"
  solarDate: Date;
  zodiacHour: string;
}

export function gregorianToLunar(date: Date): LunarInfo {
  const lunar = lunarCalendar.solarToLunar(date.getFullYear(), date.getMonth() + 1, date.getDate());

  const stemIndex = (lunar.lunarYear - 4) % 10;
  const branchIndex = (lunar.lunarYear - 4) % 12;
  const lunarYearName = `${HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10]} ${EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12]}`;

  return {
    lunarDate: {
      day: lunar.lunarDay,
      month: lunar.lunarMonth,
      year: lunar.lunarYear,
      isLeapMonth: lunar.isLeapMonth,
    },
    lunarYearName,
    solarDate: date,
    zodiacHour: LUNAR_HOURS[0],
  };
}

export function getMonthDays(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days: Date[] = [];

  // Add days from previous month to fill the first week
  const firstDayOfWeek = firstDay.getDay();
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    days.push(d);
  }

  // Add all days of current month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  // Add days from next month to complete the last week
  const lastDayOfWeek = lastDay.getDay();
  for (let i = 1; i < 7 - lastDayOfWeek; i++) {
    days.push(new Date(year, month + 1, i));
  }

  return days;
}

export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isSameMonth(date: Date, currentDate: Date): boolean {
  return date.getMonth() === currentDate.getMonth() && date.getFullYear() === currentDate.getFullYear();
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
