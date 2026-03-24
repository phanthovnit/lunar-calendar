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

export interface ConversionResult {
  lunar: LunarDate;
  solar: Date;
  canChi: {
    day: string;    // "Giáp Tý"
    month: string;  // "Kỷ Mão"
    year: string;   // "Bính Ngọ"
  };
  isLeapMonth: boolean;
  leapMonthInfo?: string; // "Tháng 2 nhuận" nếu là tháng nhuận
}

export function getCanChiYear(lunarYear: number): string {
  const stemIndex = (lunarYear - 4) % 10;
  const branchIndex = (lunarYear - 4) % 12;
  return `${HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10]} ${EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12]}`;
}

export function getCanChiMonth(lunarYear: number, lunarMonth: number): string {
  // Can chi tháng: lấy theo năm và tháng
  // Tháng 1 (Mão) năm Giáp → tháng Giáp Tý, etc.
  const yearStemIndex = (lunarYear - 4) % 10;
  const monthBranchIndex = lunarMonth + 1; // Tháng âm lịch bắt đầu từ 1 (Mão)
  // Công thức: (2 * năm Can + tháng) % 10
  const stemIndex = (yearStemIndex * 2 + lunarMonth) % 10;
  const branchIndex = (lunarMonth + 1) % 12;
  return `${HEAVENLY_STEMS[stemIndex]} ${EARTHLY_BRANCHES[branchIndex]}`;
}

export function getCanChiDay(solarDate: Date): string {
  // Can chi ngày: dựa vào ngày Julian
  const jd = Math.floor((solarDate.getTime() / 86400000) + 2440587.5);
  // Công thức: (jd + 9) % 10 cho Can, (jd + 1) % 12 cho Chi
  const stemIndex = (jd + 9) % 10;
  const branchIndex = (jd + 1) % 12;
  return `${HEAVENLY_STEMS[stemIndex >= 0 ? stemIndex : stemIndex + 10]} ${EARTHLY_BRANCHES[branchIndex >= 0 ? branchIndex : branchIndex + 12]}`;
}

export function gregorianToLunar(date: Date): ConversionResult {
  const lunar = lunarCalendar.solarToLunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const lunarDate: LunarDate = {
    day: lunar.lunarDay,
    month: lunar.lunarMonth,
    year: lunar.lunarYear,
    isLeapMonth: lunar.isLeapMonth,
  };

  return {
    lunar: lunarDate,
    solar: date,
    canChi: {
      day: getCanChiDay(date),
      month: getCanChiMonth(lunar.lunarYear, lunar.lunarMonth),
      year: getCanChiYear(lunar.lunarYear),
    },
    isLeapMonth: lunar.isLeapMonth,
    leapMonthInfo: lunar.isLeapMonth ? `Tháng ${lunar.lunarMonth} (Nhuận)` : undefined,
  };
}

export function lunarToGregorian(lunarDate: LunarDate): ConversionResult {
  const result = lunarCalendar.lunarToSolar(lunarDate.year, lunarDate.month, lunarDate.day, lunarDate.isLeapMonth);

  if (!result || result.year === 0 || result.year === undefined) {
    throw new Error("Ngày âm lịch không tồn tại");
  }

  const solarDate = new Date(result.year, result.month - 1, result.day);

  return {
    lunar: lunarDate,
    solar: solarDate,
    canChi: {
      day: getCanChiDay(solarDate),
      month: getCanChiMonth(lunarDate.year, lunarDate.month),
      year: getCanChiYear(lunarDate.year),
    },
    isLeapMonth: lunarDate.isLeapMonth,
    leapMonthInfo: lunarDate.isLeapMonth ? `Tháng ${lunarDate.month} (Nhuận)` : undefined,
  };
}

export function getLeapMonth(lunarYear: number): number {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lib = lunarCalendar as any;
  // Get solar date for 1st day of 1st lunar month of the lunarYear
  const solar = lib.lunarToSolar(lunarYear, 1, 1, false);
  if (!solar || solar.year === 0 || solar.year === undefined) {
    return 0;
  }
  // Convert solar date back to lunar to get the leap month for that lunar year
  const lunar = lib.solarToLunar(solar.year, solar.month, solar.day);
  return lunar.lunarLeapMonth || 0;
}

export function isLeapMonthInYear(lunarYear: number): boolean {
  return getLeapMonth(lunarYear) !== 0;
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
