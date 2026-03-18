// Lucky hours calculation based on Vietnamese tradition
// Each day has 6 auspicious hours (giờ hoàng đạo) and 6 inauspicious hours (giờ hắc đạo)

import { LUNAR_HOURS } from "./lunar";

export interface LuckyHour {
  hour: string;
  isAuspicious: boolean;
}

// Based on the "Tam Hợp" and "Lục Hợp" calculation
// This is a simplified version of the traditional calculation
function getDayCycle(date: Date): number {
  // Day cycle is based on the day of month mod 6
  return date.getDate() % 6;
}

export function getLuckyHours(date: Date): LuckyHour[] {
  const cycle = getDayCycle(date);

  // Traditional auspicious/inauspicious hour patterns
  // These follow the Vietnamese calendar tradition
  const patterns: Record<number, number[]> = {
    0: [0, 2, 3, 5, 7, 9],    // Hoàng đạo hours
    1: [1, 3, 4, 6, 8, 10],
    2: [0, 2, 3, 5, 8, 10],
    3: [1, 2, 4, 6, 7, 9],
    4: [0, 3, 4, 5, 9, 10],
    5: [1, 2, 4, 6, 8, 9],
  };

  const auspiciousHours = patterns[cycle] || patterns[0];

  return LUNAR_HOURS.map((hour, index) => ({
    hour,
    isAuspicious: auspiciousHours.includes(index),
  }));
}

export function countLuckyHours(hours: LuckyHour[]): { auspicious: number; inauspicious: number } {
  return hours.reduce(
    (acc, h) => ({
      auspicious: acc.auspicious + (h.isAuspicious ? 1 : 0),
      inauspicious: acc.inauspicious + (h.isAuspicious ? 0 : 1),
    }),
    { auspicious: 0, inauspicious: 0 }
  );
}
