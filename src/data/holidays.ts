// Vietnamese Lunar Holidays Data
// Format: [lunarMonth, lunarDay, name]

export interface LunarHoliday {
  month: number;
  day: number;
  name: string;
}

export const LUNAR_HOLIDAYS: LunarHoliday[] = [
  { month: 1, day: 1, name: "Tết Nguyên Đán (Mùng 1 Tết)" },
  { month: 1, day: 2, name: "Mùng 2 Tết" },
  { month: 1, day: 3, name: "Mùng 3 Tết" },
  { month: 1, day: 15, name: "Rằm tháng Giêng (Tết Nguyên Tiêu)" },
  { month: 3, day: 10, name: "Giỗ Tổ Hùng Vương" },
  { month: 5, day: 5, name: "Tết Đoan Ngọ" },
  { month: 7, day: 15, name: "Vu Lan" },
  { month: 8, day: 15, name: "Tết Trung Thu" },
  { month: 9, day: 9, name: "Tết Nguyên Siêu" },
  { month: 10, day: 15, name: "Tết Hạ Nguyên" },
  { month: 12, day: 10, name: "Tết Cơ Tu" },
  { month: 12, day: 23, name: "Ngày ông Công ông Táo" },
];

export function getHolidayName(month: number, day: number): string | null {
  const holiday = LUNAR_HOLIDAYS.find((h) => h.month === month && h.day === day);
  return holiday ? holiday.name : null;
}

export function isHoliday(month: number, day: number): boolean {
  return LUNAR_HOLIDAYS.some((h) => h.month === month && h.day === day);
}
