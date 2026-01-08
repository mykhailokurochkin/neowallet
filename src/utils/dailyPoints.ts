import { Season } from '../types';

/**
 * Determines the current season based on the date
 * Spring: March 1 - May 31
 * Summer: June 1 - August 31
 * Autumn: September 1 - November 30
 * Winter: December 1 - February 28/29
 */
export function getCurrentSeason(date: Date): Season {
  const month = date.getMonth();
  const day = date.getDate();

  if (month >= 2 && month <= 4) {
    return { name: 'spring', startMonth: 2, startDay: 1 };
  } else if (month >= 5 && month <= 7) {
    return { name: 'summer', startMonth: 5, startDay: 1 };
  } else if (month >= 8 && month <= 10) {
    return { name: 'autumn', startMonth: 8, startDay: 1 };
  } else {
    return { name: 'winter', startMonth: 11, startDay: 1 };
  }
}

/**
 * Calculates the day number within the current season
 * Example: October 2 is the 32nd day of autumn (Sept 1 = day 1)
 */
export function getDayOfSeason(date: Date): number {
  const season = getCurrentSeason(date);
  const seasonStart = new Date(date.getFullYear(), season.startMonth, season.startDay);

  if (season.name === 'winter' && date.getMonth() < 2) {
    seasonStart.setFullYear(date.getFullYear() - 1);
  }

  const diffTime = date.getTime() - seasonStart.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  return diffDays;
}

/**
 * Calculates daily points based on the day of the season
 * Day 1: 2 points
 * Day 2: 3 points
 * Day 3+: 100% of previous day + 60% of day before previous
 */
export function calculateDailyPoints(date: Date = new Date()): number {
  const dayOfSeason = getDayOfSeason(date);

  if (dayOfSeason === 1) {
    return 2;
  } else if (dayOfSeason === 2) {
    return 3;
  } else {
    let prevPrev = 2;
    let prev = 3;

    for (let day = 3; day <= dayOfSeason; day++) {
      const current = prev + (prevPrev * 0.6);
      prevPrev = prev;
      prev = current;
    }

    return Math.round(prev);
  }
}

/**
 * Formats points for display
 * If points > 1000, format as "K" (e.g., 28745 -> 29K)
 */
export function formatPoints(points: number): string {
  if (points > 1000) {
    const rounded = Math.round(points / 1000);
    return `${rounded}K`;
  }
  return points.toString();
}

/**
 * Gets daily points with formatted display value
 */
export function getDailyPoints(date: Date = new Date()) {
  const points = calculateDailyPoints(date);
  return {
    points,
    displayValue: formatPoints(points)
  };
}
